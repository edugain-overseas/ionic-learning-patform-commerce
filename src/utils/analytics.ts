const CURRENCY = "EUR";

export interface Course {
  id: number | string;
  title: string;
  price: number | string;
}

interface GaItem {
  item_id: string;
  item_name?: string;
  item_category?: string;
  price?: number;
  quantity: number;
}

const send = (event: string, params: Record<string, unknown> = {}): void => {
  window.gtag?.("event", event, params);
};

const toItem = (course: Course, quantity = 1): GaItem => ({
  item_id: String(course.id),
  item_name: course.title,
  item_category: "Course",
  price: Number(course.price),
  quantity,
});

export const trackViewItem = (course: Course): void =>
  send("view_item", {
    currency: CURRENCY,
    value: Number(course.price),
    items: [toItem(course)],
  });

export const trackAddToCart = (course: Course): void =>
  send("add_to_cart", {
    currency: CURRENCY,
    value: Number(course.price),
    items: [toItem(course)],
  });

export const trackBeginCheckout = (courses: Course[], total: number): void =>
  send("begin_checkout", {
    currency: CURRENCY,
    value: total,
    items: courses.map((c) => toItem(c)),
  });

export const trackPurchase = (params: {
  orderId: string;
  courses: Course[];
}): void =>
  send("purchase", {
    transaction_id: params.orderId,
    items: params.courses.map((c) => toItem(c)),
  });
