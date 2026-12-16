import {
  createContext,
  FC,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useLocation } from "react-router-dom";
import { App } from "@capacitor/app";
import { useUser } from "./UserContext";
import useStorage from "../hooks/useStorage";
import SheetModalAuto from "../components/SheetModalAuto/SheetModalAuto";
import ContactForm from "../components/ContactForm/ContactForm";
import CommonButton from "../components/CommonButton/CommonButton";

type Segment = "guest" | "noCourses" | "withCourses";

interface ContactUiState {
  activeMs: number;
  lastShownAt: number | null;
}

interface ContactUiContextType {
  openContactUi: () => void;
  closeContactUi: () => void;
}

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

const COOLDOWN: Record<Segment, number> = {
  guest: 2 * HOUR,
  noCourses: 2 * DAY,
  withCourses: 14 * DAY,
};

const GUEST_FIRST_SHOW_AFTER = 5 * MINUTE;
const SESSION_MIN_DELAY = 30_000;
const TICK_MS = 5_000;
const PERSIST_EVERY_MS = 30_000;

// const COOLDOWN: Record<Segment, number> = {
//   guest: 30_000, // 30 с
//   noCourses: 120_000,
//   withCourses: 120_000,
// };

// const GUEST_FIRST_SHOW_AFTER = 30_000;
// const SESSION_MIN_DELAY = 3_000;
// const TICK_MS = 1_000;
// const PERSIST_EVERY_MS = 5_000;

const STORAGE_KEY = "contact-ui-state";

const BLOCKED_PATHS = ["/basket", "/payment"];

const DEFAULT_STATE: ContactUiState = { activeMs: 0, lastShownAt: null };

const shouldShow = (
  segment: Segment,
  state: ContactUiState,
  sessionMs: number,
  now: number,
): boolean => {
  if (sessionMs < SESSION_MIN_DELAY) return false;

  const last =
    state.lastShownAt && state.lastShownAt <= now ? state.lastShownAt : null;

  if (last === null) {
    return segment === "guest"
      ? state.activeMs >= GUEST_FIRST_SHOW_AFTER
      : true;
  }
  return now - last >= COOLDOWN[segment];
};

const ContactUiContext = createContext<ContactUiContextType | null>(null);

export const useContactUi = () => useContext(ContactUiContext);

export const ContactUiProvider: FC<{ children: ReactNode }> = ({
  children,
}) => {
  const user = useUser()?.user;
  const { pathname } = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [isOpenContact, setIsOpenContact] = useState(false);

  const [stored, _, isStoreInit, flush] = useStorage<ContactUiState>(
    STORAGE_KEY,
    DEFAULT_STATE,
  );

  const stateRef = useRef<ContactUiState>({ ...DEFAULT_STATE });
  const sessionMsRef = useRef(0);
  const isAppActiveRef = useRef(true);

  const isRegistered = !!(user?.accessToken && user?.studentId);

  const segment: Segment | null = !isRegistered
    ? "guest"
    : user?.courses === undefined
    ? null
    : user.courses.length > 0
    ? "withCourses"
    : "noCourses";

  const isBlocked = BLOCKED_PATHS.some((p) => pathname.startsWith(p));

  const persist = useCallback(() => {
    flush({ ...stateRef.current });
  }, [flush]);

  useEffect(() => {
    if (!isStoreInit) return;
    stateRef.current = { ...DEFAULT_STATE, ...stored };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isStoreInit]);

  useEffect(() => {
    const handle = App.addListener("appStateChange", ({ isActive }) => {
      isAppActiveRef.current = isActive;
      if (!isActive && isStoreInit) persist();
    });
    return () => {
      handle.then((h) => h.remove());
    };
  }, [isStoreInit, persist]);

  useEffect(() => {
    if (!isStoreInit || !segment) return;

    let last = Date.now();
    let sincePersist = 0;

    const id = setInterval(() => {
      const now = Date.now();
      const delta = Math.min(now - last, TICK_MS * 2);
      last = now;

      if (!isAppActiveRef.current) return;

      stateRef.current.activeMs += delta;
      sessionMsRef.current += delta;
      sincePersist += delta;

      const canShow =
        !isOpen &&
        !isBlocked &&
        !document.querySelector("ion-modal.show-modal") &&
        shouldShow(segment, stateRef.current, sessionMsRef.current, now);

      if (canShow) {
        stateRef.current.lastShownAt = now;
        setIsOpen(true);
        persist();
        sincePersist = 0;
      } else if (sincePersist >= PERSIST_EVERY_MS) {
        persist();
        sincePersist = 0;
      }
    }, TICK_MS);

    return () => clearInterval(id);
  }, [isStoreInit, segment, isBlocked, isOpen, persist]);

  const openContactUi = useCallback(() => setIsOpen(true), []);
  const closeContactUi = useCallback(() => setIsOpen(false), []);
  const openContactModal = useCallback(() => {
    setIsOpen(false);
    setIsOpenContact(true);
  }, []);
  const closeContactModal = useCallback(() => setIsOpenContact(false), []);

  const value = useMemo(
    () => ({ openContactUi, closeContactUi }),
    [openContactUi, closeContactUi],
  );

  return (
    <ContactUiContext.Provider value={value}>
      {children}
      <SheetModalAuto isOpen={isOpen} onDidDissmiss={closeContactUi}>
        <div style={{ padding: "30rem 32rem 48rem", fontSize: "13rem" }}>
          <h3
            style={{
              margin: 0,
              marginBottom: "8rem",
              fontSize: "20rem",
              fontWeight: 600,
              color: "var(--ion-color-dark)",
            }}
          >
            Can't Find the Course You're Looking For?
          </h3>
          <p
            style={{
              marginBottom: "24rem",
              fontSize: "12rem",
              fontWeight: 500,
              color: "var(--ion-color-dark)",
            }}
          >
            We're always expanding our course catalogue. Let us know which
            course you're interested in, and we'll notify you when it becomes
            available.
          </p>
          <CommonButton
            label="Request a Course"
            onClick={openContactModal}
            block={true}
            height={32}
            backgroundColor="var(--ion-color-dark)"
            color="var(--ion-color-primary-contrast)"
          />
        </div>
      </SheetModalAuto>
      <SheetModalAuto isOpen={isOpenContact} onDidDissmiss={closeContactModal}>
        <ContactForm />
      </SheetModalAuto>
    </ContactUiContext.Provider>
  );
};
