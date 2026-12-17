import { BookingsListScreen } from "../screens/BookingsList";
import { FormBuilderScreen } from "../screens/FormBuilder";
import { FormsListScreen } from "../screens/FormsList";
import { LiveChatScreen } from "../screens/LiveChat";
import { PublicBookingScreen } from "../screens/PublicBooking";
import { PublicFormScreen } from "../screens/PublicForm";
import type { MockEntry } from "../types";

/* live chat, form builder, forms, public form, booking page, bookings. Add each screen as a file in ../screens and register it here under the
   path of the screenshot it replaces, e.g. "/product/lead.png". */
export const ENGAGE_MOCKS: Record<string, MockEntry> = {
  "/product/live-chat.png": {
    Component: LiveChatScreen,
    label: "The live chat set-up screen with the appearance settings, the install snippet and the branded widget preview for Brightwater Home Services",
    zoom: 1.2,
    start: { x: 0.15, y: 0.15 },
  },
  "/product/forms-builder.png": {
    Component: FormBuilderScreen,
    label: "The form builder for a service-visit form, with the field list, the questions on the canvas and two if-then logic rules in the inspector",
    zoom: 1.4,
    start: { x: 0.3, y: 0.07 },
  },
  "/product/form-public.png": {
    Component: PublicFormScreen,
    label: "A published AI chat form on Brightwater's branded page: the assistant has the visitor's name and address and offers real appointment slots as reply buttons",
    zoom: 1.7,
    start: { x: 0.2, y: 0.2 },
  },
  "/product/booking-page.png": {
    Component: PublicBookingScreen,
    label: "A public booking page for a free estimate with a December calendar, the open days marked, and the available time slots for the picked day",
    zoom: 1.7,
    start: { x: 0.2, y: 0.03 },
  },
  "/product/bookings.png": {
    Component: BookingsListScreen,
    label: "The My Bookings page: the booking pages the member hosts and a month calendar of upcoming meetings with customers",
    zoom: 1.4,
    start: { x: 0.14, y: 0.056 },
  },
  "/product/forms.png": {
    Component: FormsListScreen,
    label: "The forms list: cards with a live miniature of each form, marked live, draft or with unpublished changes",
    zoom: 1.5,
    start: { x: 0.14, y: 0.056 },
  },
};
