import { IonContent, IonIcon, IonPage, useIonRouter } from "@ionic/react";
import { useUser } from "../../context/UserContext";
import { useHistory, useLocation } from "react-router";
import { useCallback, useEffect, useState } from "react";
import { useAuthUi } from "../../context/AuthUIContext";
import {
  CategoryType,
  CourseType,
  useCourses,
} from "../../context/CoursesContext";
import { useObserver } from "../../hooks/useObserver";
import Header from "../../components/Header/Header";
import HomeHero from "../../components/HomeHero/HomeHero";
import HomeSliderSection from "../../components/HomeSliderSection/HomeSliderSection";
import CategoryItem from "../../components/CategoryItem/CategoryItem";
import CourseItem from "../../components/CourseItem/CourseItem";
import HomeStats from "../../components/HomeStats/HomeStats";
import HomeOfferInfo from "../../components/HomeOfferInfo/HomeOfferInfo";
import HomeFooter from "../../components/HomeFooter/HomeFooter";
import PageRefresher from "../../components/PageRefresher/PageRefresher";
import BottomDrawer from "../../components/BottomDrawer/BottomDrawer";
import CommonInternalLink from "../../components/CommonInternalLink/CommonInternalLink";
import CourseItemSkeleton from "../../components/CourseItem/CourseItemSkeleton";
import CategoryItemSkeleton from "../../components/CategoryItem/CategoryItemSkeleton";
import HomeCertificate from "../../components/HomeCertificate/HomeCertificate";
import styles from "./Home.module.scss";

const renderCategoryCard = (category: CategoryType, index: number) => {
  return <CategoryItem category={category} index={index} />;
};
const renderCourseCard = (course: CourseType) => {
  return <CourseItem course={course} variant="card" />;
};
const renderCategoryCardSkeleton = () => {
  return <CategoryItemSkeleton />;
};
const renderCourseCardSkeleton = () => {
  return <CourseItemSkeleton variant="card" />;
};

const SKELETON_ITEMS = Array.from({ length: 2 });

export const Categories = () => {
  const categories = useCourses()?.categories;
  const areCategories = !!categories?.length;

  if (areCategories) {
    return (
      <div style={{ marginBottom: "16rem" }}>
        <HomeSliderSection
          title="Categories of Courses"
          link="/courses"
          items={categories}
          renderItem={renderCategoryCard}
        />
      </div>
    );
  }

  return (
    <div style={{ marginBottom: "16rem" }}>
      <HomeSliderSection
        title="Categories of Courses"
        link="/courses"
        items={SKELETON_ITEMS}
        renderItem={renderCategoryCardSkeleton}
      />
    </div>
  );
};

export const Courses = () => {
  const courses = useCourses()?.courses;
  const areCourses = !!courses?.length;

  if (areCourses) {
    return (
      <div style={{ marginBottom: "16rem" }}>
        <HomeSliderSection
          title="Most popular Courses"
          link="/courses"
          linkInline={false}
          linkText="View all courses"
          items={courses}
          renderItem={renderCourseCard}
        />
      </div>
    );
  }

  return (
    <div style={{ marginBottom: "16rem" }}>
      <HomeSliderSection
        title="Most popular Courses"
        link="/courses"
        linkInline={false}
        linkText="View all courses"
        items={SKELETON_ITEMS}
        renderItem={renderCourseCardSkeleton}
      />
    </div>
  );
};

const COURSES_OBSERVER_OPTIONS: IntersectionObserverInit = { threshold: 0 };

const Home: React.FC = () => {
  const isAuthShown = !useUser()?.user.accessToken;
  const isTokenInit = useUser()?.user.isTokenInit;
  const router = useIonRouter();
  const location = useLocation<{ from?: string }>();
  const history = useHistory();
  const authUiInterface = useAuthUi();
  const modals = authUiInterface?.modals;

  const [isCoursesInView, setIsCoursesInView] = useState(true);

  const handleCoursesIntersect = useCallback<IntersectionObserverCallback>(
    ([entry]) => setIsCoursesInView(entry.isIntersecting),
    [],
  );

  const coursesRef = useObserver<HTMLDivElement>(
    true,
    handleCoursesIntersect,
    COURSES_OBSERVER_OPTIONS,
  );

  useEffect(() => {
    if (!isTokenInit) return;
    if (
      location.state &&
      (location.state.from === "/login" || location.state.from === "/register")
    ) {
      const isModalsReady = !!modals?.length;
      if (!isModalsReady) return;

      if (location.state.from === "/login") {
        authUiInterface?.openAuthUI("sing-in");
      } else {
        authUiInterface?.openAuthUI("sing-up");
      }

      history.replace({
        pathname: "/home",
        state: {},
      });
    }
  }, [location.state, history, modals, isTokenInit]);

  const headerProps = {
    left: [{ name: "logo", onClick: () => router.push("/home") }],
    right: [
      { name: "notification" },
      { name: "search", onClick: () => {} },
      { name: "user" },
    ],
    mode: "transparent",
  };

  return (
    <IonPage className={`${styles.page} primaryPage`} id="home">
      <Header {...headerProps} />
      <div className={styles.contentWrapper}>
        <IonContent
          fullscreen
          className={styles.homeContent}
          scrollEvents={true}
          onIonScrollStart={(e) => e.target.classList.add(styles.isScrolling)}
          onIonScrollEnd={(e) => e.target.classList.remove(styles.isScrolling)}
          style={{ ["--padding-bottom"]: isAuthShown ? "64rem" : "0" }}
        >
          <PageRefresher />

          <HomeHero />
          <Categories />
          <div ref={coursesRef}>
            <Courses />
          </div>
          <HomeCertificate />
          <HomeStats />
          <HomeOfferInfo />
          <HomeFooter />
        </IonContent>
      </div>
      <BottomDrawer
        className={styles.homeBottomDrawer}
        hidden={isCoursesInView}
      >
        <div className={styles.container}>
          <CommonInternalLink
            to="/courses"
            text="View all courses"
            bgVariant="dark"
          />
        </div>
      </BottomDrawer>
    </IonPage>
  );
};

export default Home;
