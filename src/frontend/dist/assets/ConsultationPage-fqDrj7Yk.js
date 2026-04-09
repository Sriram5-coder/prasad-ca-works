import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, u as useComposedRefs, h as cn, P as Phone, q as MessageCircle, B as Button, A as ArrowRight, s as Mail, C as Clock, g as MapPin, p as ChevronDown } from "./index-BPak7Pk6.js";
import { B as Badge } from "./badge-DzyEtqIE.js";
import { P as Primitive, u as useControllableState, c as composeEventHandlers, d as createContextScope } from "./index-BpGioVkU.js";
import { a as usePrevious, u as useSize, l as Check, L as Label, S as Select, h as SelectTrigger, i as SelectValue, j as SelectContent, k as SelectItem, g as ChevronUp } from "./select-Cv2iAR3F.js";
import { P as Presence, C as CircleHelp } from "./index-DIFeAL-f.js";
import { I as Input } from "./input-B3mMaIgD.js";
import { T as Textarea } from "./textarea-BSL-I0E-.js";
import { b as AnimatePresence, a as CircleAlert, C as CreditCard, S as SERVICE_CATEGORIES } from "./services-BIKrVet9.js";
import { a as useVerifyConsultationPayment, b as useSubmitBooking, c as useSubmitGeneralGuidanceBooking, d as useCreateConsultationCheckout } from "./useQueries-CcakcMoe.js";
import { u as ue } from "./index-DPZcIaYi.js";
import { m as motion } from "./proxy-BK1brtix.js";
import { C as Calendar } from "./calendar-6W_wQuPA.js";
import { C as CircleCheck } from "./circle-check-DV0yuIzk.js";
import { S as Star } from "./star-CRrygFVI.js";
import { U as Users } from "./users-DpXQ8yeP.js";
import { Z as Zap } from "./zap-BfymCnVb.js";
import { S as Shield } from "./shield-gY-r1pCs.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]];
const LoaderCircle = createLucideIcon("loader-circle", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
];
const Lock = createLucideIcon("lock", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
      key: "4pj2yx"
    }
  ],
  ["path", { d: "M20 3v4", key: "1olli1" }],
  ["path", { d: "M22 5h-4", key: "1gvqau" }],
  ["path", { d: "M4 17v2", key: "vumght" }],
  ["path", { d: "M5 18H3", key: "zchphs" }]
];
const Sparkles = createLucideIcon("sparkles", __iconNode);
var CHECKBOX_NAME = "Checkbox";
var [createCheckboxContext] = createContextScope(CHECKBOX_NAME);
var [CheckboxProviderImpl, useCheckboxContext] = createCheckboxContext(CHECKBOX_NAME);
function CheckboxProvider(props) {
  const {
    __scopeCheckbox,
    checked: checkedProp,
    children,
    defaultChecked,
    disabled,
    form,
    name,
    onCheckedChange,
    required,
    value = "on",
    // @ts-expect-error
    internal_do_not_use_render
  } = props;
  const [checked, setChecked] = useControllableState({
    prop: checkedProp,
    defaultProp: defaultChecked ?? false,
    onChange: onCheckedChange,
    caller: CHECKBOX_NAME
  });
  const [control, setControl] = reactExports.useState(null);
  const [bubbleInput, setBubbleInput] = reactExports.useState(null);
  const hasConsumerStoppedPropagationRef = reactExports.useRef(false);
  const isFormControl = control ? !!form || !!control.closest("form") : (
    // We set this to true by default so that events bubble to forms without JS (SSR)
    true
  );
  const context = {
    checked,
    disabled,
    setChecked,
    control,
    setControl,
    name,
    form,
    value,
    hasConsumerStoppedPropagationRef,
    required,
    defaultChecked: isIndeterminate(defaultChecked) ? false : defaultChecked,
    isFormControl,
    bubbleInput,
    setBubbleInput
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    CheckboxProviderImpl,
    {
      scope: __scopeCheckbox,
      ...context,
      children: isFunction(internal_do_not_use_render) ? internal_do_not_use_render(context) : children
    }
  );
}
var TRIGGER_NAME = "CheckboxTrigger";
var CheckboxTrigger = reactExports.forwardRef(
  ({ __scopeCheckbox, onKeyDown, onClick, ...checkboxProps }, forwardedRef) => {
    const {
      control,
      value,
      disabled,
      checked,
      required,
      setControl,
      setChecked,
      hasConsumerStoppedPropagationRef,
      isFormControl,
      bubbleInput
    } = useCheckboxContext(TRIGGER_NAME, __scopeCheckbox);
    const composedRefs = useComposedRefs(forwardedRef, setControl);
    const initialCheckedStateRef = reactExports.useRef(checked);
    reactExports.useEffect(() => {
      const form = control == null ? void 0 : control.form;
      if (form) {
        const reset = () => setChecked(initialCheckedStateRef.current);
        form.addEventListener("reset", reset);
        return () => form.removeEventListener("reset", reset);
      }
    }, [control, setChecked]);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.button,
      {
        type: "button",
        role: "checkbox",
        "aria-checked": isIndeterminate(checked) ? "mixed" : checked,
        "aria-required": required,
        "data-state": getState(checked),
        "data-disabled": disabled ? "" : void 0,
        disabled,
        value,
        ...checkboxProps,
        ref: composedRefs,
        onKeyDown: composeEventHandlers(onKeyDown, (event) => {
          if (event.key === "Enter") event.preventDefault();
        }),
        onClick: composeEventHandlers(onClick, (event) => {
          setChecked((prevChecked) => isIndeterminate(prevChecked) ? true : !prevChecked);
          if (bubbleInput && isFormControl) {
            hasConsumerStoppedPropagationRef.current = event.isPropagationStopped();
            if (!hasConsumerStoppedPropagationRef.current) event.stopPropagation();
          }
        })
      }
    );
  }
);
CheckboxTrigger.displayName = TRIGGER_NAME;
var Checkbox$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const {
      __scopeCheckbox,
      name,
      checked,
      defaultChecked,
      required,
      disabled,
      value,
      onCheckedChange,
      form,
      ...checkboxProps
    } = props;
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      CheckboxProvider,
      {
        __scopeCheckbox,
        checked,
        defaultChecked,
        disabled,
        required,
        onCheckedChange,
        name,
        form,
        value,
        internal_do_not_use_render: ({ isFormControl }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            CheckboxTrigger,
            {
              ...checkboxProps,
              ref: forwardedRef,
              __scopeCheckbox
            }
          ),
          isFormControl && /* @__PURE__ */ jsxRuntimeExports.jsx(
            CheckboxBubbleInput,
            {
              __scopeCheckbox
            }
          )
        ] })
      }
    );
  }
);
Checkbox$1.displayName = CHECKBOX_NAME;
var INDICATOR_NAME = "CheckboxIndicator";
var CheckboxIndicator = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeCheckbox, forceMount, ...indicatorProps } = props;
    const context = useCheckboxContext(INDICATOR_NAME, __scopeCheckbox);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Presence,
      {
        present: forceMount || isIndeterminate(context.checked) || context.checked === true,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Primitive.span,
          {
            "data-state": getState(context.checked),
            "data-disabled": context.disabled ? "" : void 0,
            ...indicatorProps,
            ref: forwardedRef,
            style: { pointerEvents: "none", ...props.style }
          }
        )
      }
    );
  }
);
CheckboxIndicator.displayName = INDICATOR_NAME;
var BUBBLE_INPUT_NAME = "CheckboxBubbleInput";
var CheckboxBubbleInput = reactExports.forwardRef(
  ({ __scopeCheckbox, ...props }, forwardedRef) => {
    const {
      control,
      hasConsumerStoppedPropagationRef,
      checked,
      defaultChecked,
      required,
      disabled,
      name,
      value,
      form,
      bubbleInput,
      setBubbleInput
    } = useCheckboxContext(BUBBLE_INPUT_NAME, __scopeCheckbox);
    const composedRefs = useComposedRefs(forwardedRef, setBubbleInput);
    const prevChecked = usePrevious(checked);
    const controlSize = useSize(control);
    reactExports.useEffect(() => {
      const input = bubbleInput;
      if (!input) return;
      const inputProto = window.HTMLInputElement.prototype;
      const descriptor = Object.getOwnPropertyDescriptor(
        inputProto,
        "checked"
      );
      const setChecked = descriptor.set;
      const bubbles = !hasConsumerStoppedPropagationRef.current;
      if (prevChecked !== checked && setChecked) {
        const event = new Event("click", { bubbles });
        input.indeterminate = isIndeterminate(checked);
        setChecked.call(input, isIndeterminate(checked) ? false : checked);
        input.dispatchEvent(event);
      }
    }, [bubbleInput, prevChecked, checked, hasConsumerStoppedPropagationRef]);
    const defaultCheckedRef = reactExports.useRef(isIndeterminate(checked) ? false : checked);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.input,
      {
        type: "checkbox",
        "aria-hidden": true,
        defaultChecked: defaultChecked ?? defaultCheckedRef.current,
        required,
        disabled,
        name,
        value,
        form,
        ...props,
        tabIndex: -1,
        ref: composedRefs,
        style: {
          ...props.style,
          ...controlSize,
          position: "absolute",
          pointerEvents: "none",
          opacity: 0,
          margin: 0,
          // We transform because the input is absolutely positioned but we have
          // rendered it **after** the button. This pulls it back to sit on top
          // of the button.
          transform: "translateX(-100%)"
        }
      }
    );
  }
);
CheckboxBubbleInput.displayName = BUBBLE_INPUT_NAME;
function isFunction(value) {
  return typeof value === "function";
}
function isIndeterminate(checked) {
  return checked === "indeterminate";
}
function getState(checked) {
  return isIndeterminate(checked) ? "indeterminate" : checked ? "checked" : "unchecked";
}
function Checkbox({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Checkbox$1,
    {
      "data-slot": "checkbox",
      className: cn(
        "peer border-input dark:bg-input/30 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground dark:data-[state=checked]:bg-primary data-[state=checked]:border-primary focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive size-4 shrink-0 rounded-[4px] border shadow-xs transition-shadow outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50",
        className
      ),
      ...props,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        CheckboxIndicator,
        {
          "data-slot": "checkbox-indicator",
          className: "flex items-center justify-center text-current transition-none",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "size-3.5" })
        }
      )
    }
  );
}
const TIME_SLOTS = [
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
  "5:00 PM"
];
const BENEFITS = [
  {
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-5 h-5 text-accent" }),
    title: "Expert CA Guidance",
    desc: "Consult with qualified CAs with 15+ years of experience in tax, compliance, and corporate finance."
  },
  {
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-5 h-5 text-accent" }),
    title: "Quick Response",
    desc: "We confirm all bookings within 2 hours and respond on the same business day."
  },
  {
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-5 h-5 text-accent" }),
    title: "100% Confidential",
    desc: "All information you share is kept strictly confidential under CA professional ethics."
  },
  {
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-5 h-5 text-accent" }),
    title: "Transparent Pricing",
    desc: "You'll know all costs before any engagement begins. No surprises or hidden charges."
  }
];
const FAQ_ITEMS = [
  {
    q: "How long is the consultation?",
    a: "Service-specific consultations are 30 minutes, conducted via phone, video call, or in-person at our office. For General Guidance sessions, the CA will call you within 24 hours of payment confirmation."
  },
  {
    q: "What is the ₹149 General Guidance session?",
    a: "If you're unsure which service you need, our CA will call you, understand your financial situation, and guide you toward the right service. The ₹149 fee covers this discovery call and is paid securely via Stripe."
  },
  {
    q: "Is the ₹149 payment secure?",
    a: "Yes. Payment is processed via Stripe — the same platform used by thousands of businesses worldwide. We never store your card details. The transaction is fully encrypted and secure."
  },
  {
    q: "What should I prepare for the call?",
    a: "Briefly describe your situation when filling out the form. For tax queries, having last year's ITR and Form 16 handy is helpful but not mandatory."
  },
  {
    q: "Can I reschedule if needed?",
    a: "Yes, you can reschedule up to 2 hours before your appointment. Simply WhatsApp us with your booking reference number."
  }
];
function generateReference() {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  return Array.from(
    { length: 7 },
    () => chars[Math.floor(Math.random() * chars.length)]
  ).join("");
}
function getTodayStr() {
  return (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
}
function isSunday(dateStr) {
  if (!dateStr) return false;
  return (/* @__PURE__ */ new Date(`${dateStr}T00:00:00`)).getDay() === 0;
}
function validateCommon(name, email, phone) {
  const e = {};
  if (!name.trim() || name.trim().length < 2)
    e.name = "Full name must be at least 2 characters.";
  if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    e.email = "Please enter a valid email address.";
  if (!phone.trim() || !/^[6-9]\d{9}$/.test(phone.replace(/\s/g, "")))
    e.phone = "Enter a valid 10-digit Indian mobile number (starts with 6–9).";
  return e;
}
function TrustBadge({ text }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5 text-sm text-foreground/80", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-4 h-4 text-accent shrink-0" }),
    text
  ] });
}
function FAQAccordion() {
  const [openIdx, setOpenIdx] = reactExports.useState(null);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: FAQ_ITEMS.map((item, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "border border-border rounded-lg overflow-hidden",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: "w-full flex items-center justify-between px-4 py-3 text-left text-sm font-medium text-foreground hover:bg-muted/40 transition-colors",
            onClick: () => setOpenIdx(openIdx === idx ? null : idx),
            "aria-expanded": openIdx === idx,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: item.q }),
              openIdx === idx ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "w-4 h-4 text-muted-foreground shrink-0" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-4 h-4 text-muted-foreground shrink-0" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: openIdx === idx && /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { height: 0, opacity: 0 },
            animate: { height: "auto", opacity: 1 },
            exit: { height: 0, opacity: 0 },
            transition: { duration: 0.22, ease: "easeInOut" },
            className: "overflow-hidden",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "px-4 pb-4 pt-1 text-sm text-muted-foreground leading-relaxed", children: item.a })
          },
          "faq-body"
        ) })
      ]
    },
    item.q
  )) });
}
function FieldError({ msg }) {
  if (!msg) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-destructive text-xs mt-1.5", role: "alert", children: msg });
}
function PaymentVerifying() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, scale: 0.96 },
      animate: { opacity: 1, scale: 1 },
      className: "bg-card rounded-2xl border border-border shadow-elevated p-10 text-center",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-8 h-8 text-primary animate-spin" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-serif text-xl font-bold text-foreground mb-2", children: "Verifying Your Payment" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Please wait while we confirm your payment with Stripe…" })
      ]
    }
  );
}
function PaymentFailed({ onRetry }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, scale: 0.96 },
      animate: { opacity: 1, scale: 1 },
      className: "bg-card rounded-2xl border border-destructive/30 shadow-elevated p-10 text-center",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center mx-auto mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-8 h-8 text-destructive" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-serif text-xl font-bold text-foreground mb-2", children: "Payment Could Not Be Verified" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-6 max-w-xs mx-auto", children: "We couldn't confirm your payment. If you were charged, please contact us with your Stripe receipt and we'll sort it out immediately." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3 justify-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { onClick: onRetry, variant: "outline", children: "Try Again" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "mailto:info@prasadcaworks.in", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { className: "bg-primary text-primary-foreground w-full sm:w-auto", children: "Contact Support" }) })
        ] })
      ]
    }
  );
}
function SuccessCard({
  booking,
  onReset
}) {
  const nextSteps = booking.isGuidance ? [
    "Payment confirmed via Stripe — your booking is locked in.",
    "Our CA will call you within 24 hours on the number you provided.",
    "The CA will understand your full situation and guide you to the right service.",
    "You'll also receive a confirmation email with your booking details."
  ] : [
    "Our team will call/WhatsApp you within 2 hours to confirm.",
    "You'll receive an email with the meeting link and consultation details.",
    "Keep any relevant documents handy for a productive session.",
    "Join the call at your chosen time — it's that simple!"
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, scale: 0.96 },
      animate: { opacity: 1, scale: 1 },
      transition: { duration: 0.4, ease: "easeOut" },
      className: "bg-card rounded-2xl border border-border shadow-elevated p-8 text-center",
      "data-ocid": "booking-success-card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-primary/15 flex items-center justify-center mx-auto mb-5 ring-4 ring-primary/20", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-9 h-9 text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-serif text-2xl font-bold text-foreground mb-1", children: booking.isGuidance && booking.paymentVerified ? "Payment Confirmed!" : "Booking Confirmed!" }),
        booking.isGuidance ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-6 max-w-sm mx-auto leading-relaxed", children: booking.paymentVerified ? "Your ₹149 payment has been verified. Our CA will call you within 24 hours." : "Your booking request has been received. Complete payment to confirm your session." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-6", children: "Your consultation has been successfully scheduled." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/40 rounded-xl p-4 mb-6 text-left space-y-2.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Reference #" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "secondary",
                className: "font-mono tracking-widest text-xs",
                children: booking.reference
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Name" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-foreground", children: booking.name })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Type" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-primary/15 text-primary border-primary/30 hover:bg-primary/15 text-xs pointer-events-none", children: booking.isGuidance ? "General Guidance · ₹149" : "Service Consultation · Free" })
          ] }),
          booking.date && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Date" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-foreground", children: booking.date })
          ] }),
          booking.time && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Time" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-foreground", children: booking.time })
          ] }),
          booking.service && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground shrink-0", children: "Service" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-foreground text-right truncate", children: booking.service })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-left mb-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3", children: "What Happens Next" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("ol", { className: "space-y-2.5", children: nextSteps.map((step, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "li",
            {
              className: "flex items-start gap-3 text-sm text-foreground",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-5 h-5 rounded-full bg-primary/15 text-primary text-xs font-bold flex items-center justify-center shrink-0 mt-0.5", children: idx + 1 }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: step })
              ]
            },
            step
          )) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "outline",
            className: "w-full",
            onClick: onReset,
            "data-ocid": "book-another-btn",
            children: "Book Another Consultation"
          }
        )
      ]
    }
  );
}
function PathSelectorCards({
  selected,
  onSelect
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8",
      "data-ocid": "path-selector",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.button,
          {
            type: "button",
            onClick: () => onSelect(selected === "service" ? null : "service"),
            whileHover: { y: -3 },
            whileTap: { scale: 0.98 },
            transition: { duration: 0.2 },
            className: `relative text-left rounded-2xl border-2 p-6 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${selected === "service" ? "border-primary bg-primary/10 shadow-[0_4px_24px_oklch(0.65_0.22_170/0.25)]" : "border-border bg-card hover:border-primary/50 hover:bg-primary/5"}`,
            "aria-pressed": selected === "service",
            "data-ocid": "path-service-card",
            children: [
              selected === "service" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute top-4 right-4 w-5 h-5 rounded-full bg-primary flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-3.5 h-3.5 text-primary-foreground" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-11 h-11 rounded-xl bg-primary/15 flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-5 h-5 text-primary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-serif text-lg font-bold text-foreground mb-1.5 leading-snug", children: "I know what service I need" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: "Select your service category, pick a specific service, and schedule a consultation with our expert CA." }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5 mt-4 text-xs font-semibold text-primary", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-3.5 h-3.5" }),
                "Free · 30-min session"
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.button,
          {
            type: "button",
            onClick: () => onSelect(selected === "guidance" ? null : "guidance"),
            whileHover: { y: -3 },
            whileTap: { scale: 0.98 },
            transition: { duration: 0.2 },
            className: `relative text-left rounded-2xl border-2 p-6 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${selected === "guidance" ? "border-primary bg-primary/10 shadow-[0_4px_24px_oklch(0.65_0.22_170/0.25)]" : "border-border bg-card hover:border-primary/50 hover:bg-primary/5"}`,
            "aria-pressed": selected === "guidance",
            "data-ocid": "path-guidance-card",
            children: [
              selected === "guidance" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute top-4 right-4 w-5 h-5 rounded-full bg-primary flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-3.5 h-3.5 text-primary-foreground" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-11 h-11 rounded-xl bg-primary/15 flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleHelp, { className: "w-5 h-5 text-primary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-serif text-lg font-bold text-foreground mb-1.5 leading-snug", children: "I need guidance — not sure which service" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: "Not sure what you need? Our CA will call you, understand your situation, and guide you to the right solution." }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5 mt-4 text-xs font-semibold text-primary", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "w-3.5 h-3.5" }),
                "₹149 · Pay securely via Stripe"
              ] })
            ]
          }
        )
      ]
    }
  );
}
function ServiceForm({
  onSuccess
}) {
  var _a;
  const { mutateAsync, isPending } = useSubmitBooking();
  const initial = {
    name: "",
    email: "",
    phone: "",
    serviceCategory: "",
    specificService: "",
    preferredDate: "",
    preferredTime: "",
    query: "",
    privacy: false
  };
  const [form, setForm] = reactExports.useState(initial);
  const [errors, setErrors] = reactExports.useState({});
  const [touched, setTouched] = reactExports.useState({});
  const categoryServices = form.serviceCategory ? ((_a = SERVICE_CATEGORIES.find((c) => c.id === form.serviceCategory)) == null ? void 0 : _a.services) ?? [] : [];
  const validate = reactExports.useCallback((f) => {
    const e = {
      ...validateCommon(f.name, f.email, f.phone)
    };
    if (!f.serviceCategory)
      e.serviceCategory = "Please select a service category.";
    if (!f.preferredDate) e.preferredDate = "Please choose a preferred date.";
    else if (f.preferredDate < getTodayStr())
      e.preferredDate = "Date cannot be in the past.";
    else if (isSunday(f.preferredDate))
      e.preferredDate = "We are closed on Sundays. Please select another day.";
    if (!f.preferredTime)
      e.preferredTime = "Please select a preferred time slot.";
    if (!f.query.trim() || f.query.trim().length < 20)
      e.query = "Please describe your query (at least 20 characters).";
    if (f.query.trim().length > 500)
      e.query = "Query should not exceed 500 characters.";
    if (!f.privacy) e.privacy = "Please accept the privacy policy to proceed.";
    return e;
  }, []);
  const setField = (key, val) => {
    setForm((prev) => {
      const next = { ...prev, [key]: val };
      if (key === "serviceCategory") next.specificService = "";
      if (touched[key]) {
        const errs = validate(next);
        setErrors((p) => ({
          ...p,
          [key]: errs[key]
        }));
      }
      return next;
    });
  };
  const handleBlur = (name) => {
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({
      ...prev,
      [name]: validate({ ...form })[name]
    }));
  };
  const isFormValid = Object.keys(validate(form)).length === 0;
  const handleSubmit = async (e) => {
    var _a2, _b;
    e.preventDefault();
    const touchAll = {
      name: true,
      email: true,
      phone: true,
      serviceCategory: true,
      preferredDate: true,
      preferredTime: true,
      query: true,
      privacy: true
    };
    setTouched(touchAll);
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    try {
      await mutateAsync({
        name: form.name,
        email: form.email,
        phone: form.phone,
        serviceCategory: form.serviceCategory,
        preferredDate: form.preferredDate,
        preferredTime: form.preferredTime,
        queryDescription: form.query,
        consultationType: "serviceSpecific"
      });
    } catch {
    }
    const catLabel = form.specificService ? (_a2 = categoryServices.find((s) => s.id === form.specificService)) == null ? void 0 : _a2.title : (_b = SERVICE_CATEGORIES.find((c) => c.id === form.serviceCategory)) == null ? void 0 : _b.name;
    ue.success("Booking confirmed! We'll reach out within 2 hours.");
    onSuccess({
      reference: generateReference(),
      name: form.name,
      date: (/* @__PURE__ */ new Date(`${form.preferredDate}T00:00:00`)).toLocaleDateString(
        "en-IN",
        {
          weekday: "long",
          day: "numeric",
          month: "long",
          year: "numeric"
        }
      ),
      time: form.preferredTime,
      service: catLabel ?? form.serviceCategory,
      isGuidance: false
    });
  };
  const fe = (name) => touched[name] ? /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, { msg: errors[name] }) : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 12 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: -8 },
      transition: { duration: 0.3 },
      className: "bg-card rounded-2xl border border-border shadow-elevated p-6 sm:p-8",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-6 pb-5 border-b border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-xl bg-primary/15 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-4 h-4 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-serif text-xl font-bold text-foreground", children: "Service-Specific Consultation" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Complimentary 30-minute session with a qualified CA" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "form",
          {
            onSubmit: handleSubmit,
            noValidate: true,
            className: "space-y-5",
            "data-ocid": "service-consultation-form",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Label,
                    {
                      htmlFor: "sf-name",
                      className: "mb-1.5 block text-sm font-medium",
                      children: [
                        "Full Name ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "sf-name",
                      placeholder: "Rahul Sharma",
                      value: form.name,
                      onChange: (e) => setField("name", e.target.value),
                      onBlur: () => handleBlur("name"),
                      className: touched.name && errors.name ? "border-destructive" : "",
                      "data-ocid": "sf-input-name"
                    }
                  ),
                  fe("name")
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Label,
                    {
                      htmlFor: "sf-email",
                      className: "mb-1.5 block text-sm font-medium",
                      children: [
                        "Email Address ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "sf-email",
                      type: "email",
                      placeholder: "rahul@example.com",
                      value: form.email,
                      onChange: (e) => setField("email", e.target.value),
                      onBlur: () => handleBlur("email"),
                      className: touched.email && errors.email ? "border-destructive" : "",
                      "data-ocid": "sf-input-email"
                    }
                  ),
                  fe("email")
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Label,
                  {
                    htmlFor: "sf-phone",
                    className: "mb-1.5 block text-sm font-medium",
                    children: [
                      "Phone Number ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex items-center px-3 rounded-md border border-input bg-muted text-muted-foreground text-sm shrink-0", children: "+91" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "sf-phone",
                      type: "tel",
                      placeholder: "9876543210",
                      value: form.phone,
                      onChange: (e) => setField(
                        "phone",
                        e.target.value.replace(/\D/g, "").slice(0, 10)
                      ),
                      onBlur: () => handleBlur("phone"),
                      className: `flex-1 ${touched.phone && errors.phone ? "border-destructive" : ""}`,
                      "data-ocid": "sf-input-phone"
                    }
                  )
                ] }),
                fe("phone")
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "mb-1.5 block text-sm font-medium", children: [
                  "Service Category ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Select,
                  {
                    value: form.serviceCategory,
                    onValueChange: (v) => {
                      setField("serviceCategory", v);
                      setTouched((p) => ({ ...p, serviceCategory: true }));
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        SelectTrigger,
                        {
                          className: touched.serviceCategory && errors.serviceCategory ? "border-destructive" : "",
                          "data-ocid": "sf-select-category",
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select a service category…" })
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: SERVICE_CATEGORIES.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: cat.id, children: cat.name }, cat.id)) })
                    ]
                  }
                ),
                fe("serviceCategory")
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: categoryServices.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, height: 0 },
                  animate: { opacity: 1, height: "auto" },
                  exit: { opacity: 0, height: 0 },
                  transition: { duration: 0.2 },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "mb-1.5 block text-sm font-medium", children: [
                      "Specific Service",
                      " ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground font-normal", children: "(optional)" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Select,
                      {
                        value: form.specificService,
                        onValueChange: (v) => setField("specificService", v),
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "sf-select-specific-service", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select specific service…" }) }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: categoryServices.map((svc) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: svc.id, children: svc.title }, svc.id)) })
                        ]
                      }
                    )
                  ]
                },
                "specific-svc"
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Label,
                    {
                      htmlFor: "sf-date",
                      className: "mb-1.5 block text-sm font-medium",
                      children: [
                        "Preferred Date ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "sf-date",
                      type: "date",
                      min: getTodayStr(),
                      value: form.preferredDate,
                      onChange: (e) => setField("preferredDate", e.target.value),
                      onBlur: () => handleBlur("preferredDate"),
                      className: touched.preferredDate && errors.preferredDate ? "border-destructive" : "",
                      "data-ocid": "sf-input-date"
                    }
                  ),
                  fe("preferredDate")
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "mb-1.5 block text-sm font-medium", children: [
                    "Preferred Time ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Select,
                    {
                      value: form.preferredTime,
                      onValueChange: (v) => {
                        setField("preferredTime", v);
                        setTouched((p) => ({ ...p, preferredTime: true }));
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          SelectTrigger,
                          {
                            className: touched.preferredTime && errors.preferredTime ? "border-destructive" : "",
                            "data-ocid": "sf-select-time",
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select time…" })
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: TIME_SLOTS.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: t, children: t }, t)) })
                      ]
                    }
                  ),
                  fe("preferredTime")
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Label,
                  {
                    htmlFor: "sf-query",
                    className: "mb-1.5 block text-sm font-medium",
                    children: [
                      "Your Query ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Textarea,
                  {
                    id: "sf-query",
                    placeholder: "Briefly describe your tax or compliance question. E.g. 'I received an IT notice for AY 2023-24 and need help responding…'",
                    rows: 4,
                    value: form.query,
                    onChange: (e) => setField("query", e.target.value),
                    onBlur: () => handleBlur("query"),
                    className: `resize-none ${touched.query && errors.query ? "border-destructive" : ""}`,
                    "data-ocid": "sf-textarea-query"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between mt-1.5 gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 min-w-0", children: fe("query") }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "span",
                    {
                      className: `text-xs shrink-0 ${form.query.length > 500 ? "text-destructive" : "text-muted-foreground"}`,
                      children: [
                        form.query.length,
                        "/500"
                      ]
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Checkbox,
                    {
                      id: "sf-privacy",
                      checked: form.privacy,
                      onCheckedChange: (v) => {
                        setField("privacy", v === true);
                        setTouched((p) => ({ ...p, privacy: true }));
                      },
                      className: touched.privacy && errors.privacy ? "border-destructive" : "",
                      "data-ocid": "sf-checkbox-privacy"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Label,
                    {
                      htmlFor: "sf-privacy",
                      className: "text-sm text-muted-foreground leading-relaxed cursor-pointer",
                      children: "I agree to the privacy policy and consent to being contacted by Prasad CA Works regarding my query."
                    }
                  )
                ] }),
                fe("privacy")
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "submit",
                  size: "lg",
                  disabled: !isFormValid || isPending,
                  className: "w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold gap-2 transition-smooth",
                  "data-ocid": "sf-submit-btn",
                  children: isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 animate-spin" }),
                    "Confirming Booking…"
                  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-4 h-4" }),
                    "Schedule Consultation",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4" })
                  ] })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-xs text-muted-foreground", children: "No spam. Your information is safe and never shared." })
            ]
          }
        )
      ]
    }
  );
}
function GuidanceForm() {
  const submitGuidance = useSubmitGeneralGuidanceBooking();
  const createCheckout = useCreateConsultationCheckout();
  const initial = {
    name: "",
    email: "",
    phone: "",
    situation: "",
    privacy: false
  };
  const [form, setForm] = reactExports.useState(initial);
  const [errors, setErrors] = reactExports.useState({});
  const [touched, setTouched] = reactExports.useState({});
  const isRedirecting = submitGuidance.isPending || createCheckout.isPending;
  const validate = reactExports.useCallback((f) => {
    const e = {
      ...validateCommon(f.name, f.email, f.phone)
    };
    if (!f.situation.trim() || f.situation.trim().length < 30)
      e.situation = "Please describe your situation (at least 30 characters).";
    if (f.situation.trim().length > 600)
      e.situation = "Description should not exceed 600 characters.";
    if (!f.privacy) e.privacy = "Please accept the privacy policy to proceed.";
    return e;
  }, []);
  const setField = (key, val) => {
    setForm((prev) => {
      const next = { ...prev, [key]: val };
      if (touched[key]) {
        const errs = validate(next);
        setErrors((p) => ({
          ...p,
          [key]: errs[key]
        }));
      }
      return next;
    });
  };
  const handleBlur = (name) => {
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({
      ...prev,
      [name]: validate({ ...form })[name]
    }));
  };
  const isFormValid = Object.keys(validate(form)).length === 0;
  const handleSubmit = async (e) => {
    e.preventDefault();
    const touchAll = {
      name: true,
      email: true,
      phone: true,
      situation: true,
      privacy: true
    };
    setTouched(touchAll);
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    try {
      const bookingId = await submitGuidance.mutateAsync({
        name: form.name,
        email: form.email,
        phone: form.phone,
        preferredDate: "",
        preferredTime: "",
        queryDescription: form.situation,
        consultationType: "generalGuidance",
        serviceCategory: "general"
      });
      const checkoutUrl = await createCheckout.mutateAsync(bookingId);
      ue.success("Redirecting to secure payment…");
      window.location.href = checkoutUrl;
    } catch (err) {
      ue.error(
        "Something went wrong. Please try again or contact us directly."
      );
      console.error("Checkout error:", err);
    }
  };
  const fe = (name) => touched[name] ? /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, { msg: errors[name] }) : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 12 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: -8 },
      transition: { duration: 0.3 },
      className: "bg-card rounded-2xl border border-border shadow-elevated p-6 sm:p-8",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-5 pb-5 border-b border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-xl bg-primary/15 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleHelp, { className: "w-4 h-4 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-serif text-xl font-bold text-foreground", children: "General Guidance Session" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Our CA will call you to understand your situation and guide you" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-xl bg-primary/8 border border-primary/25 p-4 mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "w-5 h-5 text-primary shrink-0 mt-0.5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground mb-1", children: "₹149 · Paid securely via Stripe" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed", children: "Not sure which CA service fits your need? Fill in a brief description of your situation. After submitting, you'll be redirected to a secure Stripe checkout page to complete the ₹149 payment. Our CA will call you within 24 hours of payment confirmation." })
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 bg-muted/40 rounded-lg px-4 py-2.5 mb-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-4 h-4 text-muted-foreground shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
            "Payment processed by",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: "Stripe" }),
            " — your card details are never stored on our servers. 256-bit SSL encryption."
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "form",
          {
            onSubmit: handleSubmit,
            noValidate: true,
            className: "space-y-5",
            "data-ocid": "guidance-consultation-form",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Label,
                    {
                      htmlFor: "gf-name",
                      className: "mb-1.5 block text-sm font-medium",
                      children: [
                        "Full Name ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "gf-name",
                      placeholder: "Rahul Sharma",
                      value: form.name,
                      onChange: (e) => setField("name", e.target.value),
                      onBlur: () => handleBlur("name"),
                      className: touched.name && errors.name ? "border-destructive" : "",
                      "data-ocid": "gf-input-name"
                    }
                  ),
                  fe("name")
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Label,
                    {
                      htmlFor: "gf-email",
                      className: "mb-1.5 block text-sm font-medium",
                      children: [
                        "Email Address ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "gf-email",
                      type: "email",
                      placeholder: "rahul@example.com",
                      value: form.email,
                      onChange: (e) => setField("email", e.target.value),
                      onBlur: () => handleBlur("email"),
                      className: touched.email && errors.email ? "border-destructive" : "",
                      "data-ocid": "gf-input-email"
                    }
                  ),
                  fe("email")
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Label,
                  {
                    htmlFor: "gf-phone",
                    className: "mb-1.5 block text-sm font-medium",
                    children: [
                      "Phone Number ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex items-center px-3 rounded-md border border-input bg-muted text-muted-foreground text-sm shrink-0", children: "+91" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "gf-phone",
                      type: "tel",
                      placeholder: "9876543210",
                      value: form.phone,
                      onChange: (e) => setField(
                        "phone",
                        e.target.value.replace(/\D/g, "").slice(0, 10)
                      ),
                      onBlur: () => handleBlur("phone"),
                      className: `flex-1 ${touched.phone && errors.phone ? "border-destructive" : ""}`,
                      "data-ocid": "gf-input-phone"
                    }
                  )
                ] }),
                fe("phone")
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Label,
                  {
                    htmlFor: "gf-situation",
                    className: "mb-1.5 block text-sm font-medium",
                    children: [
                      "Describe Your Situation ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-2", children: "Tell us what's on your mind — a tax notice, starting a business, compliance confusion, or anything financial. No need to know the technical terms." }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Textarea,
                  {
                    id: "gf-situation",
                    placeholder: "E.g. 'I received a notice from the Income Tax department and I'm not sure what to do. I'm also thinking of registering my business but don't know where to start…'",
                    rows: 5,
                    value: form.situation,
                    onChange: (e) => setField("situation", e.target.value),
                    onBlur: () => handleBlur("situation"),
                    className: `resize-none ${touched.situation && errors.situation ? "border-destructive" : ""}`,
                    "data-ocid": "gf-textarea-situation"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between mt-1.5 gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 min-w-0", children: fe("situation") }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "span",
                    {
                      className: `text-xs shrink-0 ${form.situation.length > 600 ? "text-destructive" : "text-muted-foreground"}`,
                      children: [
                        form.situation.length,
                        "/600"
                      ]
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Checkbox,
                    {
                      id: "gf-privacy",
                      checked: form.privacy,
                      onCheckedChange: (v) => {
                        setField("privacy", v === true);
                        setTouched((p) => ({ ...p, privacy: true }));
                      },
                      className: touched.privacy && errors.privacy ? "border-destructive" : "",
                      "data-ocid": "gf-checkbox-privacy"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Label,
                    {
                      htmlFor: "gf-privacy",
                      className: "text-sm text-muted-foreground leading-relaxed cursor-pointer",
                      children: "I agree to the privacy policy and consent to being contacted by Prasad CA Works. I understand I will be redirected to Stripe to complete the ₹149 payment."
                    }
                  )
                ] }),
                fe("privacy")
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "submit",
                  size: "lg",
                  disabled: !isFormValid || isRedirecting,
                  className: "w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold gap-2 transition-smooth",
                  "data-ocid": "gf-submit-btn",
                  children: isRedirecting ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 animate-spin" }),
                    createCheckout.isPending ? "Redirecting to Stripe…" : "Processing…"
                  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "w-4 h-4" }),
                    "Proceed to Pay ₹149",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4" })
                  ] })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-center text-xs text-muted-foreground flex items-center justify-center gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-3 h-3" }),
                "Secured by Stripe · No card details stored on this site"
              ] })
            ]
          }
        )
      ]
    }
  );
}
function Sidebar() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "lg:col-span-2 space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, x: 20 },
        animate: { opacity: 1, x: 0 },
        transition: { duration: 0.45, delay: 0.1 },
        className: "bg-card rounded-2xl border border-border shadow-subtle p-6",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-serif text-xl font-bold text-foreground mb-5", children: "Why Choose Us?" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: BENEFITS.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0", children: b.icon }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground mb-0.5", children: b.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed", children: b.desc })
            ] })
          ] }, b.title)) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, x: 20 },
        animate: { opacity: 1, x: 0 },
        transition: { duration: 0.45, delay: 0.2 },
        className: "bg-primary rounded-2xl p-6 text-primary-foreground",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-serif text-lg font-bold mb-4", children: "Contact Us Directly" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center gap-3 text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-4 h-4 text-accent shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "a",
                {
                  href: "tel:+919876543210",
                  className: "hover:text-accent transition-colors",
                  "data-ocid": "contact-phone",
                  children: "+91 98765 43210"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center gap-3 text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "w-4 h-4 text-accent shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "a",
                {
                  href: "mailto:info@prasadcaworks.in",
                  className: "hover:text-accent transition-colors truncate",
                  "data-ocid": "contact-email",
                  children: "info@prasadcaworks.in"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center gap-3 text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-4 h-4 text-accent shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "a",
                {
                  href: "https://wa.me/919876543210",
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className: "hover:text-accent transition-colors",
                  "data-ocid": "contact-whatsapp",
                  children: "WhatsApp: +91 98765 43210"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center gap-3 text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4 text-accent shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Mon – Sat, 9:00 AM – 6:00 PM" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-3 text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-4 h-4 text-accent shrink-0 mt-0.5" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Hyderabad, Telangana" })
            ] })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, x: 20 },
        animate: { opacity: 1, x: 0 },
        transition: { duration: 0.45, delay: 0.3 },
        className: "bg-card rounded-2xl border border-border shadow-subtle p-6",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1 mb-3", children: [1, 2, 3, 4, 5].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-4 h-4 fill-accent text-accent" }, n)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("blockquote", { className: "text-sm text-foreground leading-relaxed mb-4 italic", children: '"I had no idea which CA service I needed. Booked the General Guidance session for ₹149 — the CA called me within a day, understood my situation, and gave me a clear roadmap. Best ₹149 I ever spent!"' }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-5 h-5 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: "Priya Mehta" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Freelancer, Mumbai" })
            ] })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, x: 20 },
        animate: { opacity: 1, x: 0 },
        transition: { duration: 0.45, delay: 0.4 },
        className: "bg-card rounded-2xl border border-border shadow-subtle p-6",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-serif text-lg font-bold text-foreground mb-4", children: "Frequently Asked" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(FAQAccordion, {})
        ]
      }
    )
  ] });
}
function PaymentReturnHandler({
  sessionId,
  onVerified,
  onFailed
}) {
  const verifyPayment = useVerifyConsultationPayment();
  const [verifying, setVerifying] = reactExports.useState(true);
  const onVerifiedRef = reactExports.useCallback(onVerified, []);
  const onFailedRef = reactExports.useCallback(onFailed, []);
  const mutateRef = verifyPayment.mutateAsync;
  reactExports.useEffect(() => {
    let cancelled = false;
    const run = async () => {
      try {
        const status = await mutateRef(sessionId);
        if (cancelled) return;
        if (status === "paid") {
          onVerifiedRef({
            reference: generateReference(),
            name: "You",
            isGuidance: true,
            paymentVerified: true
          });
        } else {
          onFailedRef();
        }
      } catch {
        if (!cancelled) onFailedRef();
      } finally {
        if (!cancelled) setVerifying(false);
      }
    };
    run();
    return () => {
      cancelled = true;
    };
  }, [sessionId, mutateRef, onVerifiedRef, onFailedRef]);
  if (verifying) return /* @__PURE__ */ jsxRuntimeExports.jsx(PaymentVerifying, {});
  return null;
}
function ConsultationPage() {
  const [activePath, setActivePath] = reactExports.useState(null);
  const [success, setSuccess] = reactExports.useState(null);
  const [paymentFailed, setPaymentFailed] = reactExports.useState(false);
  const params = new URLSearchParams(window.location.search);
  const paymentParam = params.get("payment");
  const sessionId = params.get("session_id");
  const isPaymentReturn = paymentParam === "success" && typeof sessionId === "string" && sessionId.length > 0;
  const handleReset = () => {
    setSuccess(null);
    setActivePath(null);
    setPaymentFailed(false);
    window.history.replaceState({}, "", window.location.pathname);
  };
  const handlePaymentVerified = (booking) => {
    ue.success("Payment confirmed! Our CA will call you within 24 hours.");
    setSuccess(booking);
    window.history.replaceState({}, "", window.location.pathname);
  };
  const handlePaymentFailed = () => {
    setPaymentFailed(true);
    window.history.replaceState({}, "", window.location.pathname);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "gradient-hero py-16 px-4",
        "data-ocid": "consultation-hero",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-4xl mx-auto text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 20 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.5 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "mb-4 bg-accent/20 text-accent border-accent/30 hover:bg-accent/20 pointer-events-none", children: "Book a Consultation" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-serif text-4xl md:text-5xl font-bold text-primary-foreground mb-4 leading-tight", children: "Get Expert CA Guidance" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/75 text-lg md:text-xl mb-8 max-w-2xl mx-auto leading-relaxed", children: "Whether you need specific service help or aren't sure where to start — our chartered accountants are here for you." }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-center gap-4 md:gap-8", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(TrustBadge, { text: "Service consultation — free" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TrustBadge, { text: "General guidance — ₹149 via Stripe" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TrustBadge, { text: "Response within 24 hours" })
              ] })
            ]
          }
        ) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-14 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-10 items-start", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AnimatePresence, { mode: "wait", children: [
        success && /* @__PURE__ */ jsxRuntimeExports.jsx(
          SuccessCard,
          {
            booking: success,
            onReset: handleReset
          },
          "success"
        ),
        !success && paymentFailed && /* @__PURE__ */ jsxRuntimeExports.jsx(PaymentFailed, { onRetry: handleReset }, "failed"),
        !success && !paymentFailed && isPaymentReturn && sessionId && /* @__PURE__ */ jsxRuntimeExports.jsx(
          PaymentReturnHandler,
          {
            sessionId,
            onVerified: handlePaymentVerified,
            onFailed: handlePaymentFailed
          },
          "verify"
        ),
        !success && !paymentFailed && !isPaymentReturn && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            exit: { opacity: 0 },
            transition: { duration: 0.35 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-serif text-2xl font-bold text-foreground mb-1", children: "How can we help you today?" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Choose the option that best fits your situation below." })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                PathSelectorCards,
                {
                  selected: activePath,
                  onSelect: setActivePath
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(AnimatePresence, { mode: "wait", children: [
                activePath === "service" && /* @__PURE__ */ jsxRuntimeExports.jsx(ServiceForm, { onSuccess: setSuccess }, "service-form"),
                activePath === "guidance" && /* @__PURE__ */ jsxRuntimeExports.jsx(GuidanceForm, {}, "guidance-form"),
                activePath === null && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.div,
                  {
                    initial: { opacity: 0 },
                    animate: { opacity: 1 },
                    exit: { opacity: 0 },
                    transition: { duration: 0.2 },
                    className: "rounded-2xl border border-dashed border-border bg-card/40 p-10 text-center",
                    "data-ocid": "path-placeholder",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-2xl bg-muted/60 flex items-center justify-center mx-auto mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-7 h-7 text-muted-foreground" }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed", children: "Select one of the options above to see the booking form." })
                    ]
                  },
                  "placeholder"
                )
              ] })
            ]
          },
          "paths"
        )
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Sidebar, {})
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-muted/40 border-t border-border py-10 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-1", children: "Have an urgent query?" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-serif text-xl font-bold text-foreground mb-5", children: "Call us directly — Mon–Sat, 9 AM to 6 PM" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-center gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "a",
          {
            href: "tel:+919876543210",
            className: "inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold text-sm hover:bg-primary/90 transition-smooth shadow-charcoal",
            "data-ocid": "cta-call-btn",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-4 h-4" }),
              "+91 98765 43210"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "a",
          {
            href: "https://wa.me/919876543210",
            target: "_blank",
            rel: "noopener noreferrer",
            className: "inline-flex items-center gap-2 bg-card border border-border hover:border-primary/50 text-foreground px-6 py-3 rounded-lg font-semibold text-sm transition-smooth",
            "data-ocid": "cta-whatsapp-btn",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-4 h-4 text-primary" }),
              "Chat on WhatsApp"
            ]
          }
        )
      ] })
    ] }) })
  ] });
}
export {
  ConsultationPage
};
