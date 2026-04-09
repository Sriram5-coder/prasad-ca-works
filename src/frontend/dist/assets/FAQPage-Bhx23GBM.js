import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, u as useComposedRefs, o, h as cn, p as ChevronDown, B as Button, P as Phone, q as MessageCircle } from "./index-BPak7Pk6.js";
import { u as useControllableState, P as Primitive, e as useId, c as composeEventHandlers, d as createContextScope, g as useLayoutEffect2, a as createCollection, b as useDirection } from "./index-BpGioVkU.js";
import { P as Presence, C as CircleHelp } from "./index-DIFeAL-f.js";
import { B as Badge } from "./badge-DzyEtqIE.js";
import { I as Input } from "./input-B3mMaIgD.js";
import { m as motion } from "./proxy-BK1brtix.js";
import { S as Search, X } from "./x-BhwrIC1x.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }],
  ["path", { d: "m9 16 2 2 4-4", key: "19s6y9" }]
];
const CalendarCheck = createLucideIcon("calendar-check", __iconNode);
var COLLAPSIBLE_NAME = "Collapsible";
var [createCollapsibleContext, createCollapsibleScope] = createContextScope(COLLAPSIBLE_NAME);
var [CollapsibleProvider, useCollapsibleContext] = createCollapsibleContext(COLLAPSIBLE_NAME);
var Collapsible = reactExports.forwardRef(
  (props, forwardedRef) => {
    const {
      __scopeCollapsible,
      open: openProp,
      defaultOpen,
      disabled,
      onOpenChange,
      ...collapsibleProps
    } = props;
    const [open, setOpen] = useControllableState({
      prop: openProp,
      defaultProp: defaultOpen ?? false,
      onChange: onOpenChange,
      caller: COLLAPSIBLE_NAME
    });
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      CollapsibleProvider,
      {
        scope: __scopeCollapsible,
        disabled,
        contentId: useId(),
        open,
        onOpenToggle: reactExports.useCallback(() => setOpen((prevOpen) => !prevOpen), [setOpen]),
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Primitive.div,
          {
            "data-state": getState$1(open),
            "data-disabled": disabled ? "" : void 0,
            ...collapsibleProps,
            ref: forwardedRef
          }
        )
      }
    );
  }
);
Collapsible.displayName = COLLAPSIBLE_NAME;
var TRIGGER_NAME$1 = "CollapsibleTrigger";
var CollapsibleTrigger = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeCollapsible, ...triggerProps } = props;
    const context = useCollapsibleContext(TRIGGER_NAME$1, __scopeCollapsible);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.button,
      {
        type: "button",
        "aria-controls": context.contentId,
        "aria-expanded": context.open || false,
        "data-state": getState$1(context.open),
        "data-disabled": context.disabled ? "" : void 0,
        disabled: context.disabled,
        ...triggerProps,
        ref: forwardedRef,
        onClick: composeEventHandlers(props.onClick, context.onOpenToggle)
      }
    );
  }
);
CollapsibleTrigger.displayName = TRIGGER_NAME$1;
var CONTENT_NAME$1 = "CollapsibleContent";
var CollapsibleContent = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { forceMount, ...contentProps } = props;
    const context = useCollapsibleContext(CONTENT_NAME$1, props.__scopeCollapsible);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Presence, { present: forceMount || context.open, children: ({ present }) => /* @__PURE__ */ jsxRuntimeExports.jsx(CollapsibleContentImpl, { ...contentProps, ref: forwardedRef, present }) });
  }
);
CollapsibleContent.displayName = CONTENT_NAME$1;
var CollapsibleContentImpl = reactExports.forwardRef((props, forwardedRef) => {
  const { __scopeCollapsible, present, children, ...contentProps } = props;
  const context = useCollapsibleContext(CONTENT_NAME$1, __scopeCollapsible);
  const [isPresent, setIsPresent] = reactExports.useState(present);
  const ref = reactExports.useRef(null);
  const composedRefs = useComposedRefs(forwardedRef, ref);
  const heightRef = reactExports.useRef(0);
  const height = heightRef.current;
  const widthRef = reactExports.useRef(0);
  const width = widthRef.current;
  const isOpen = context.open || isPresent;
  const isMountAnimationPreventedRef = reactExports.useRef(isOpen);
  const originalStylesRef = reactExports.useRef(void 0);
  reactExports.useEffect(() => {
    const rAF = requestAnimationFrame(() => isMountAnimationPreventedRef.current = false);
    return () => cancelAnimationFrame(rAF);
  }, []);
  useLayoutEffect2(() => {
    const node = ref.current;
    if (node) {
      originalStylesRef.current = originalStylesRef.current || {
        transitionDuration: node.style.transitionDuration,
        animationName: node.style.animationName
      };
      node.style.transitionDuration = "0s";
      node.style.animationName = "none";
      const rect = node.getBoundingClientRect();
      heightRef.current = rect.height;
      widthRef.current = rect.width;
      if (!isMountAnimationPreventedRef.current) {
        node.style.transitionDuration = originalStylesRef.current.transitionDuration;
        node.style.animationName = originalStylesRef.current.animationName;
      }
      setIsPresent(present);
    }
  }, [context.open, present]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Primitive.div,
    {
      "data-state": getState$1(context.open),
      "data-disabled": context.disabled ? "" : void 0,
      id: context.contentId,
      hidden: !isOpen,
      ...contentProps,
      ref: composedRefs,
      style: {
        [`--radix-collapsible-content-height`]: height ? `${height}px` : void 0,
        [`--radix-collapsible-content-width`]: width ? `${width}px` : void 0,
        ...props.style
      },
      children: isOpen && children
    }
  );
});
function getState$1(open) {
  return open ? "open" : "closed";
}
var Root = Collapsible;
var Trigger = CollapsibleTrigger;
var Content = CollapsibleContent;
var ACCORDION_NAME = "Accordion";
var ACCORDION_KEYS = ["Home", "End", "ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight"];
var [Collection, useCollection, createCollectionScope] = createCollection(ACCORDION_NAME);
var [createAccordionContext] = createContextScope(ACCORDION_NAME, [
  createCollectionScope,
  createCollapsibleScope
]);
var useCollapsibleScope = createCollapsibleScope();
var Accordion$1 = o.forwardRef(
  (props, forwardedRef) => {
    const { type, ...accordionProps } = props;
    const singleProps = accordionProps;
    const multipleProps = accordionProps;
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Collection.Provider, { scope: props.__scopeAccordion, children: type === "multiple" ? /* @__PURE__ */ jsxRuntimeExports.jsx(AccordionImplMultiple, { ...multipleProps, ref: forwardedRef }) : /* @__PURE__ */ jsxRuntimeExports.jsx(AccordionImplSingle, { ...singleProps, ref: forwardedRef }) });
  }
);
Accordion$1.displayName = ACCORDION_NAME;
var [AccordionValueProvider, useAccordionValueContext] = createAccordionContext(ACCORDION_NAME);
var [AccordionCollapsibleProvider, useAccordionCollapsibleContext] = createAccordionContext(
  ACCORDION_NAME,
  { collapsible: false }
);
var AccordionImplSingle = o.forwardRef(
  (props, forwardedRef) => {
    const {
      value: valueProp,
      defaultValue,
      onValueChange = () => {
      },
      collapsible = false,
      ...accordionSingleProps
    } = props;
    const [value, setValue] = useControllableState({
      prop: valueProp,
      defaultProp: defaultValue ?? "",
      onChange: onValueChange,
      caller: ACCORDION_NAME
    });
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      AccordionValueProvider,
      {
        scope: props.__scopeAccordion,
        value: o.useMemo(() => value ? [value] : [], [value]),
        onItemOpen: setValue,
        onItemClose: o.useCallback(() => collapsible && setValue(""), [collapsible, setValue]),
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(AccordionCollapsibleProvider, { scope: props.__scopeAccordion, collapsible, children: /* @__PURE__ */ jsxRuntimeExports.jsx(AccordionImpl, { ...accordionSingleProps, ref: forwardedRef }) })
      }
    );
  }
);
var AccordionImplMultiple = o.forwardRef((props, forwardedRef) => {
  const {
    value: valueProp,
    defaultValue,
    onValueChange = () => {
    },
    ...accordionMultipleProps
  } = props;
  const [value, setValue] = useControllableState({
    prop: valueProp,
    defaultProp: defaultValue ?? [],
    onChange: onValueChange,
    caller: ACCORDION_NAME
  });
  const handleItemOpen = o.useCallback(
    (itemValue) => setValue((prevValue = []) => [...prevValue, itemValue]),
    [setValue]
  );
  const handleItemClose = o.useCallback(
    (itemValue) => setValue((prevValue = []) => prevValue.filter((value2) => value2 !== itemValue)),
    [setValue]
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    AccordionValueProvider,
    {
      scope: props.__scopeAccordion,
      value,
      onItemOpen: handleItemOpen,
      onItemClose: handleItemClose,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(AccordionCollapsibleProvider, { scope: props.__scopeAccordion, collapsible: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(AccordionImpl, { ...accordionMultipleProps, ref: forwardedRef }) })
    }
  );
});
var [AccordionImplProvider, useAccordionContext] = createAccordionContext(ACCORDION_NAME);
var AccordionImpl = o.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAccordion, disabled, dir, orientation = "vertical", ...accordionProps } = props;
    const accordionRef = o.useRef(null);
    const composedRefs = useComposedRefs(accordionRef, forwardedRef);
    const getItems = useCollection(__scopeAccordion);
    const direction = useDirection(dir);
    const isDirectionLTR = direction === "ltr";
    const handleKeyDown = composeEventHandlers(props.onKeyDown, (event) => {
      var _a;
      if (!ACCORDION_KEYS.includes(event.key)) return;
      const target = event.target;
      const triggerCollection = getItems().filter((item) => {
        var _a2;
        return !((_a2 = item.ref.current) == null ? void 0 : _a2.disabled);
      });
      const triggerIndex = triggerCollection.findIndex((item) => item.ref.current === target);
      const triggerCount = triggerCollection.length;
      if (triggerIndex === -1) return;
      event.preventDefault();
      let nextIndex = triggerIndex;
      const homeIndex = 0;
      const endIndex = triggerCount - 1;
      const moveNext = () => {
        nextIndex = triggerIndex + 1;
        if (nextIndex > endIndex) {
          nextIndex = homeIndex;
        }
      };
      const movePrev = () => {
        nextIndex = triggerIndex - 1;
        if (nextIndex < homeIndex) {
          nextIndex = endIndex;
        }
      };
      switch (event.key) {
        case "Home":
          nextIndex = homeIndex;
          break;
        case "End":
          nextIndex = endIndex;
          break;
        case "ArrowRight":
          if (orientation === "horizontal") {
            if (isDirectionLTR) {
              moveNext();
            } else {
              movePrev();
            }
          }
          break;
        case "ArrowDown":
          if (orientation === "vertical") {
            moveNext();
          }
          break;
        case "ArrowLeft":
          if (orientation === "horizontal") {
            if (isDirectionLTR) {
              movePrev();
            } else {
              moveNext();
            }
          }
          break;
        case "ArrowUp":
          if (orientation === "vertical") {
            movePrev();
          }
          break;
      }
      const clampedIndex = nextIndex % triggerCount;
      (_a = triggerCollection[clampedIndex].ref.current) == null ? void 0 : _a.focus();
    });
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      AccordionImplProvider,
      {
        scope: __scopeAccordion,
        disabled,
        direction: dir,
        orientation,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Collection.Slot, { scope: __scopeAccordion, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Primitive.div,
          {
            ...accordionProps,
            "data-orientation": orientation,
            ref: composedRefs,
            onKeyDown: disabled ? void 0 : handleKeyDown
          }
        ) })
      }
    );
  }
);
var ITEM_NAME = "AccordionItem";
var [AccordionItemProvider, useAccordionItemContext] = createAccordionContext(ITEM_NAME);
var AccordionItem$1 = o.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAccordion, value, ...accordionItemProps } = props;
    const accordionContext = useAccordionContext(ITEM_NAME, __scopeAccordion);
    const valueContext = useAccordionValueContext(ITEM_NAME, __scopeAccordion);
    const collapsibleScope = useCollapsibleScope(__scopeAccordion);
    const triggerId = useId();
    const open = value && valueContext.value.includes(value) || false;
    const disabled = accordionContext.disabled || props.disabled;
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      AccordionItemProvider,
      {
        scope: __scopeAccordion,
        open,
        disabled,
        triggerId,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Root,
          {
            "data-orientation": accordionContext.orientation,
            "data-state": getState(open),
            ...collapsibleScope,
            ...accordionItemProps,
            ref: forwardedRef,
            disabled,
            open,
            onOpenChange: (open2) => {
              if (open2) {
                valueContext.onItemOpen(value);
              } else {
                valueContext.onItemClose(value);
              }
            }
          }
        )
      }
    );
  }
);
AccordionItem$1.displayName = ITEM_NAME;
var HEADER_NAME = "AccordionHeader";
var AccordionHeader = o.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAccordion, ...headerProps } = props;
    const accordionContext = useAccordionContext(ACCORDION_NAME, __scopeAccordion);
    const itemContext = useAccordionItemContext(HEADER_NAME, __scopeAccordion);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.h3,
      {
        "data-orientation": accordionContext.orientation,
        "data-state": getState(itemContext.open),
        "data-disabled": itemContext.disabled ? "" : void 0,
        ...headerProps,
        ref: forwardedRef
      }
    );
  }
);
AccordionHeader.displayName = HEADER_NAME;
var TRIGGER_NAME = "AccordionTrigger";
var AccordionTrigger$1 = o.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAccordion, ...triggerProps } = props;
    const accordionContext = useAccordionContext(ACCORDION_NAME, __scopeAccordion);
    const itemContext = useAccordionItemContext(TRIGGER_NAME, __scopeAccordion);
    const collapsibleContext = useAccordionCollapsibleContext(TRIGGER_NAME, __scopeAccordion);
    const collapsibleScope = useCollapsibleScope(__scopeAccordion);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Collection.ItemSlot, { scope: __scopeAccordion, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Trigger,
      {
        "aria-disabled": itemContext.open && !collapsibleContext.collapsible || void 0,
        "data-orientation": accordionContext.orientation,
        id: itemContext.triggerId,
        ...collapsibleScope,
        ...triggerProps,
        ref: forwardedRef
      }
    ) });
  }
);
AccordionTrigger$1.displayName = TRIGGER_NAME;
var CONTENT_NAME = "AccordionContent";
var AccordionContent$1 = o.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAccordion, ...contentProps } = props;
    const accordionContext = useAccordionContext(ACCORDION_NAME, __scopeAccordion);
    const itemContext = useAccordionItemContext(CONTENT_NAME, __scopeAccordion);
    const collapsibleScope = useCollapsibleScope(__scopeAccordion);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Content,
      {
        role: "region",
        "aria-labelledby": itemContext.triggerId,
        "data-orientation": accordionContext.orientation,
        ...collapsibleScope,
        ...contentProps,
        ref: forwardedRef,
        style: {
          ["--radix-accordion-content-height"]: "var(--radix-collapsible-content-height)",
          ["--radix-accordion-content-width"]: "var(--radix-collapsible-content-width)",
          ...props.style
        }
      }
    );
  }
);
AccordionContent$1.displayName = CONTENT_NAME;
function getState(open) {
  return open ? "open" : "closed";
}
var Root2 = Accordion$1;
var Item = AccordionItem$1;
var Header = AccordionHeader;
var Trigger2 = AccordionTrigger$1;
var Content2 = AccordionContent$1;
function Accordion({
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Root2, { "data-slot": "accordion", ...props });
}
function AccordionItem({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Item,
    {
      "data-slot": "accordion-item",
      className: cn("border-b last:border-b-0", className),
      ...props
    }
  );
}
function AccordionTrigger({
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Header, { className: "flex", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Trigger2,
    {
      "data-slot": "accordion-trigger",
      className: cn(
        "focus-visible:border-ring focus-visible:ring-ring/50 flex flex-1 items-start justify-between gap-4 rounded-md py-4 text-left text-sm font-medium transition-all outline-none hover:underline focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 [&[data-state=open]>svg]:rotate-180",
        className
      ),
      ...props,
      children: [
        children,
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "text-muted-foreground pointer-events-none size-4 shrink-0 translate-y-0.5 transition-transform duration-200" })
      ]
    }
  ) });
}
function AccordionContent({
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Content2,
    {
      "data-slot": "accordion-content",
      className: "data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down overflow-hidden text-sm",
      ...props,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cn("pt-0 pb-4", className), children })
    }
  );
}
const FAQS = [
  // Income Tax (8)
  {
    id: "it1",
    question: "What is the last date for ITR filing for salaried individuals?",
    answer: "The due date for filing ITR for salaried individuals is typically July 31st of the assessment year. For FY 2024-25, this would be July 31, 2025. Late filing attracts a penalty of up to ₹5,000 under Section 234F.",
    category: "income-tax"
  },
  {
    id: "it2",
    question: "What documents are required for ITR filing?",
    answer: "Key documents include Form 16 from employer, bank statements, Form 26AS/AIS, investment proofs (80C, 80D), HRA receipts, and capital gains statements. We provide a detailed checklist specific to your income profile.",
    category: "income-tax"
  },
  {
    id: "it3",
    question: "What is the new tax regime and should I opt for it?",
    answer: "The new tax regime offers lower slab rates but without most deductions like 80C, HRA, etc. Whether it benefits you depends on your deductions. We analyze both regimes and recommend the one that minimizes your tax liability.",
    category: "income-tax"
  },
  {
    id: "it4",
    question: "How is capital gains tax calculated on property sale?",
    answer: "LTCG on property sold after 2 years is taxed at 20% with indexation benefit. STCG (within 2 years) is added to income and taxed at slab rates. After Budget 2024, LTCG is 12.5% without indexation for properties purchased after July 23, 2024.",
    category: "income-tax"
  },
  {
    id: "it5",
    question: "What happens if I receive an income tax notice?",
    answer: "Don't panic — most notices are routine. Common notices include 143(1) for processing discrepancies, 139(9) for defective returns, or 148 for reassessment. We analyze the notice, prepare a detailed response, and represent you before the assessing officer.",
    category: "income-tax"
  },
  {
    id: "it6",
    question: "Can I file ITR for previous years?",
    answer: "You can file belated returns for 2 previous financial years. For example, in FY 2024-25, you can file returns for FY 2023-24 and FY 2022-23. Belated returns attract late fees, and you cannot carry forward certain losses.",
    category: "income-tax"
  },
  {
    id: "it7",
    question: "What is TDS and who is required to deduct it?",
    answer: "TDS (Tax Deducted at Source) is advance tax deducted by the payer on payments like salary, rent, professional fees. Individuals/HUF with turnover above ₹1 crore (business) or ₹50 lakh (profession) must deduct TDS. Employers must deduct TDS on all salary payments.",
    category: "income-tax"
  },
  {
    id: "it8",
    question: "How can NRIs file their Indian income tax returns?",
    answer: "NRIs must file ITR if their Indian income exceeds the basic exemption limit. We handle NRI ITR filing remotely with complete DTAA analysis, FEMA compliance, and guidance on optimizing NRE/NRO account taxation.",
    category: "income-tax"
  },
  // GST (8)
  {
    id: "gst1",
    question: "What is the GST registration threshold?",
    answer: "Businesses with annual turnover exceeding ₹40 lakh (goods) or ₹20 lakh (services) in most states must register for GST. For special category states (NE states, Uttarakhand, etc.), the threshold is ₹10 lakh.",
    category: "gst"
  },
  {
    id: "gst2",
    question: "What documents are needed for GST registration?",
    answer: "Required documents include PAN card, Aadhaar, business address proof, bank statement, and photograph. For companies/LLPs, additionally need COI, MOA/AOA, and board resolution. We process registration within 2-3 working days.",
    category: "gst"
  },
  {
    id: "gst3",
    question: "What is the due date for GSTR-1 and GSTR-3B?",
    answer: "GSTR-1 (outward supplies) is due on 11th of the following month (monthly) or quarterly. GSTR-3B (summary return with tax payment) is due on 20th of the following month for monthly filers. Late filing attracts penalties of ₹50/day (₹20/day for nil returns).",
    category: "gst"
  },
  {
    id: "gst4",
    question: "Can I claim Input Tax Credit (ITC) on all purchases?",
    answer: "ITC is available on goods and services used for business purposes, but not on personal expenses, food & beverages, outdoor catering, beauty treatment, and club membership fees. Proper reconciliation of 2B with books is essential for maximizing genuine ITC.",
    category: "gst"
  },
  {
    id: "gst5",
    question: "What is the GST Composition Scheme?",
    answer: "The Composition Scheme is for small businesses with turnover up to ₹1.5 crore. They pay a fixed lower tax rate (1% for manufacturers, 2.5% for restaurants, 0.5% for traders) but cannot collect GST from customers or claim ITC.",
    category: "gst"
  },
  {
    id: "gst6",
    question: "How do I apply for GST refund on exports?",
    answer: "Exporters can claim GST refund through RFD-01 on the GST portal. The process involves filing GSTR-1 with export details, GSTR-3B, and providing shipping bills/FIRC. Refunds are typically processed within 60 days of complete application.",
    category: "gst"
  },
  {
    id: "gst7",
    question: "What is E-invoice and who needs to generate it?",
    answer: "E-invoicing is mandatory for businesses with turnover above ₹5 crore. It involves generating invoices on the IRP (Invoice Registration Portal) which assigns a unique IRN. This auto-populates GSTR-1 and prevents fake invoicing.",
    category: "gst"
  },
  {
    id: "gst8",
    question: "What happens if I miss filing GST returns?",
    answer: "Late GSTR-3B filing attracts ₹50/day penalty (₹20 for nil returns), capped at ₹10,000. Additionally, 18% interest applies on unpaid tax. Consistent non-filers risk GST registration cancellation and loss of ITC for buyers.",
    category: "gst"
  },
  // Company Registration (6)
  {
    id: "cr1",
    question: "What is the difference between Pvt Ltd, LLP, and OPC?",
    answer: "Private Limited Companies have 2-200 shareholders with limited liability and are best for fundraising. LLPs combine partnership flexibility with limited liability, ideal for professionals. OPCs allow solo entrepreneurs with limited liability — minimum 1 director/shareholder.",
    category: "registration"
  },
  {
    id: "cr2",
    question: "How long does it take to register a Private Limited Company?",
    answer: "With all documents in order, we complete Pvt Ltd incorporation in 10-15 working days. This includes name approval, DIN/DSC procurement, MOA/AOA drafting, and filing with MCA. We keep you updated at every step.",
    category: "registration"
  },
  {
    id: "cr3",
    question: "What is the minimum capital required to start a company?",
    answer: "There is no minimum paid-up capital requirement for Private Limited Companies in India after the 2013 Companies Act amendment. You can incorporate with even ₹1. However, authorized capital determines government fees, so we advise a practical starting amount.",
    category: "registration"
  },
  {
    id: "cr4",
    question: "What are the annual compliance requirements for a Pvt Ltd company?",
    answer: "Annual compliances include ROC filings (AOC-4 for financial statements, MGT-7 for annual return), statutory audit, income tax return, GST returns, Director KYC, and board/general meeting minutes. We offer a comprehensive annual compliance package.",
    category: "registration"
  },
  {
    id: "cr5",
    question: "What is MSME / Udyam registration and its benefits?",
    answer: "Udyam registration is for micro, small, and medium enterprises. Benefits include priority sector lending at lower rates, protection against delayed payments, government procurement preference, and various state/central subsidies for machinery and technology.",
    category: "registration"
  },
  {
    id: "cr6",
    question: "Can an NRI or foreign national start a company in India?",
    answer: "Yes, NRIs and foreign nationals can incorporate Indian companies. Foreign nationals can be directors (with DIN) and shareholders subject to FDI policy and FEMA regulations. We assist with all FEMA compliances for foreign-owned Indian companies.",
    category: "registration"
  },
  // Audit (5)
  {
    id: "au1",
    question: "Is statutory audit mandatory for all companies?",
    answer: "Yes, all companies registered under the Companies Act 2013 must get their accounts audited by a Chartered Accountant. The audit must be completed and financial statements filed with ROC within 6 months of the financial year end.",
    category: "audit"
  },
  {
    id: "au2",
    question: "When is tax audit under Section 44AB required?",
    answer: "Tax audit is mandatory if business turnover exceeds ₹1 crore (₹10 crore if 95%+ transactions are digital) or professional receipts exceed ₹50 lakh. The audit report in Form 3CA/3CB with 3CD must be filed before September 30 of the assessment year.",
    category: "audit"
  },
  {
    id: "au3",
    question: "What is the difference between internal and statutory audit?",
    answer: "Statutory audit is mandated by law to verify financial statements for shareholders, while internal audit is voluntary and focuses on operational efficiency, risk management, and internal controls. Internal audits happen throughout the year, while statutory audit is annual.",
    category: "audit"
  },
  {
    id: "au4",
    question: "What is due diligence and when is it needed?",
    answer: "Due diligence is an independent investigation of a business before a major transaction — merger, acquisition, or investment. It assesses financial health, legal compliance, liabilities, and risks. It's essential for any deal to protect investor interests.",
    category: "audit"
  },
  {
    id: "au5",
    question: "How long does a statutory audit take?",
    answer: "Statutory audit typically takes 2-4 weeks depending on company size and records quality. For timely completion, we recommend finalizing books by April 30th. We work with your accounts team to ensure minimal disruption to operations.",
    category: "audit"
  },
  // Accounting (4)
  {
    id: "acc1",
    question: "What accounting software do you work with?",
    answer: "We work with all major accounting software — Tally Prime, QuickBooks, Zoho Books, SAP, and Excel-based systems. We can also set up and migrate your data to the most suitable software for your business type and size.",
    category: "accounting"
  },
  {
    id: "acc2",
    question: "What is Virtual CFO service and who needs it?",
    answer: "Virtual CFO provides strategic financial leadership on a part-time, cost-effective basis. It's ideal for startups and SMEs that need expert financial guidance — fundraising, investor reporting, cash flow management — without the overhead of a full-time CFO.",
    category: "accounting"
  },
  {
    id: "acc3",
    question: "How often will I receive MIS reports?",
    answer: "We provide monthly MIS reports by the 10th of the following month. Reports include P&L, balance sheet, cash flow statement, budget vs actual analysis, and key business ratios. We customize report formats to match your management's requirements.",
    category: "accounting"
  },
  {
    id: "acc4",
    question: "What is included in your payroll processing service?",
    answer: "Our payroll service covers monthly salary computation, statutory deductions (PF, ESI, PT, TDS), payslip generation, bank transfer advice, monthly PF/ESI/PT returns, and annual Form 16 issuance for all employees.",
    category: "accounting"
  },
  // General (5)
  {
    id: "gen1",
    question: "How can I book a consultation with Prasad CA Works?",
    answer: "You can book a consultation through our website's 'Book Consultation' page. If you have a specific service in mind (income tax, GST, audit, etc.), select it directly. If you're unsure what you need and want a general financial guidance session, you can book a ₹149 General Guidance Consultation — our CA will understand your situation and guide you to the right services. You can also call us at +91 98765 43210 or WhatsApp for quick queries.",
    category: "general"
  },
  {
    id: "gen2",
    question: "Do you serve clients outside Hyderabad?",
    answer: "Yes, we serve clients pan-India. Most services are handled digitally through our secure document portal. For services requiring physical presence, we coordinate remotely with all required documentation. NRI clients are served fully online.",
    category: "general"
  },
  {
    id: "gen3",
    question: "How do you protect my financial data and documents?",
    answer: "We take data security seriously. All documents are stored in encrypted, password-protected systems. We sign NDAs with all clients, maintain strict confidentiality policies, and our team undergoes regular security training. Data is never shared with third parties without consent.",
    category: "general"
  },
  {
    id: "gen4",
    question: "What are your fee structures?",
    answer: "Our fees are transparent and value-based, not just time-based. We offer fixed-fee packages for standard services (ITR filing, GST returns, company registration) and retainer arrangements for ongoing work. We share a detailed fee proposal before starting any engagement.",
    category: "general"
  },
  {
    id: "gen5",
    question: "Are you ICAI registered Chartered Accountants?",
    answer: "Yes, all our partners and senior team members are fully qualified Chartered Accountants registered with the Institute of Chartered Accountants of India (ICAI). We maintain all required professional certifications and follow the ICAI Code of Ethics strictly.",
    category: "general"
  }
];
const CATEGORIES = [
  { id: "all", label: "All Questions" },
  { id: "income-tax", label: "Income Tax" },
  { id: "gst", label: "GST" },
  { id: "registration", label: "Company Registration" },
  { id: "audit", label: "Audit" },
  { id: "accounting", label: "Accounting" },
  { id: "general", label: "General" }
];
const CATEGORY_LABELS = {
  "income-tax": "Income Tax",
  gst: "GST",
  registration: "Company Registration",
  audit: "Audit",
  accounting: "Accounting",
  general: "General"
};
function HighlightedText({ text, query }) {
  if (!query.trim()) return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: text });
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const parts = text.split(new RegExp(`(${escaped})`, "gi"));
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: parts.map((part, i) => {
    const key = `${part.slice(0, 8)}-${i}`;
    if (part.toLowerCase() === query.toLowerCase()) {
      return /* @__PURE__ */ jsxRuntimeExports.jsx(
        "mark",
        {
          className: "bg-accent/25 text-accent font-semibold rounded-sm px-0.5 not-italic",
          children: part
        },
        key
      );
    }
    return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: part }, key);
  }) });
}
function FAQGroup({
  category,
  faqs,
  search,
  index
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 16 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true },
      transition: { delay: index * 0.06, duration: 0.4 },
      className: "mb-10",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1 w-8 rounded-full bg-accent" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-lg font-bold text-accent tracking-wide uppercase", children: CATEGORY_LABELS[category] ?? category }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Badge,
            {
              variant: "secondary",
              className: "ml-auto text-xs bg-accent/15 text-accent border border-accent/20",
              children: [
                faqs.length,
                " ",
                faqs.length === 1 ? "question" : "questions"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Accordion, { type: "single", collapsible: true, className: "space-y-2", children: faqs.map((faq, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, x: -8 },
            whileInView: { opacity: 1, x: 0 },
            viewport: { once: true },
            transition: { delay: i * 0.03 + index * 0.06 },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              AccordionItem,
              {
                value: faq.id,
                className: "border border-border/60 rounded-xl overflow-hidden bg-card shadow-subtle hover:border-accent/30 transition-smooth data-[state=open]:border-accent/40",
                "data-ocid": `faq-item-${faq.id}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    AccordionTrigger,
                    {
                      className: "px-5 py-4 text-left font-medium text-foreground hover:text-accent hover:no-underline data-[state=open]:text-accent data-[state=open]:font-semibold transition-smooth",
                      "data-ocid": `faq-trigger-${faq.id}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(HighlightedText, { text: faq.question, query: search })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    AccordionContent,
                    {
                      className: "px-5 pb-5 pt-0 text-foreground/65 text-sm leading-relaxed border-t border-border/40",
                      "data-ocid": `faq-content-${faq.id}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(HighlightedText, { text: faq.answer, query: search }) })
                    }
                  )
                ]
              }
            )
          },
          faq.id
        )) })
      ]
    }
  );
}
function FAQPage() {
  const [activeCategory, setActiveCategory] = reactExports.useState("all");
  const [search, setSearch] = reactExports.useState("");
  const handleClear = reactExports.useCallback(() => {
    setSearch("");
    setActiveCategory("all");
  }, []);
  const filteredFAQs = reactExports.useMemo(() => {
    const q = search.toLowerCase().trim();
    return FAQS.filter((f) => {
      const matchCat = activeCategory === "all" || f.category === activeCategory;
      const matchSearch = !q || f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [activeCategory, search]);
  const grouped = reactExports.useMemo(() => {
    const order = [
      "income-tax",
      "gst",
      "registration",
      "audit",
      "accounting",
      "general"
    ];
    const map = /* @__PURE__ */ new Map();
    for (const faq of filteredFAQs) {
      const list = map.get(faq.category) ?? [];
      list.push(faq);
      map.set(faq.category, list);
    }
    return order.filter((cat) => map.has(cat)).map((cat) => ({ category: cat, faqs: map.get(cat) }));
  }, [filteredFAQs]);
  const hasResults = filteredFAQs.length > 0;
  const isFiltered = search.trim() !== "" || activeCategory !== "all";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "gradient-hero py-20 md:py-28 relative overflow-hidden",
        "data-ocid": "faq-hero",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              "aria-hidden": true,
              className: "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-accent/5 pointer-events-none"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              "aria-hidden": true,
              className: "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full border border-accent/8 pointer-events-none"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 text-center relative z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 24 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.5 },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-2 bg-accent/15 border border-accent/25 rounded-full px-4 py-1.5 text-accent text-sm font-medium mb-6", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleHelp, { size: 14 }),
                  "Knowledge Base"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-4xl md:text-6xl font-bold text-foreground mb-4 leading-tight", children: [
                  "Frequently Asked",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block text-accent", children: "Questions" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-foreground/65 text-lg md:text-xl mb-10 max-w-2xl mx-auto", children: [
                  "Find instant answers to ",
                  FAQS.length,
                  "+ common questions about taxes, GST, company registration, audits, and more."
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "max-w-xl mx-auto relative",
                    "data-ocid": "faq-search-wrapper",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Search,
                        {
                          size: 18,
                          className: "absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground z-10 pointer-events-none"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Input,
                        {
                          placeholder: "Search questions — try 'capital gains' or 'GST registration'…",
                          value: search,
                          onChange: (e) => setSearch(e.target.value),
                          className: "pl-11 pr-10 h-12 bg-card text-foreground rounded-xl border-border/60 shadow-elevated text-base focus-visible:ring-2 focus-visible:ring-accent placeholder:text-muted-foreground",
                          "data-ocid": "faq-search",
                          "aria-label": "Search FAQs"
                        }
                      ),
                      search && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          onClick: () => setSearch(""),
                          className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors p-1",
                          "aria-label": "Clear search",
                          "data-ocid": "faq-search-clear",
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 16 })
                        }
                      )
                    ]
                  }
                ),
                isFiltered && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.p,
                  {
                    initial: { opacity: 0 },
                    animate: { opacity: 1 },
                    className: "mt-3 text-foreground/50 text-sm",
                    "data-ocid": "faq-result-count",
                    children: hasResults ? `${filteredFAQs.length} result${filteredFAQs.length !== 1 ? "s" : ""} found` : "No results found"
                  }
                )
              ]
            }
          ) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-14 bg-background", "data-ocid": "faq-content", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 max-w-4xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "flex flex-wrap gap-2 mb-10",
          role: "tablist",
          "aria-label": "FAQ categories",
          "data-ocid": "faq-filters",
          children: CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                role: "tab",
                "aria-selected": isActive,
                onClick: () => setActiveCategory(cat.id),
                className: [
                  "relative px-4 py-2 rounded-full text-sm font-medium transition-smooth",
                  isActive ? "bg-accent text-accent-foreground shadow-md" : "bg-card text-foreground/65 border border-border hover:border-accent/40 hover:text-accent hover:bg-accent/8"
                ].join(" "),
                "data-ocid": `faq-filter-${cat.id}`,
                children: cat.label
              },
              cat.id
            );
          })
        }
      ),
      isFiltered && hasResults && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: -4 },
          animate: { opacity: 1, y: 0 },
          className: "flex items-center justify-between bg-accent/8 border border-accent/20 rounded-lg px-4 py-2.5 mb-8",
          "data-ocid": "faq-summary",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-accent font-medium", children: [
              "Showing ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: filteredFAQs.length }),
              " ",
              filteredFAQs.length === 1 ? "result" : "results",
              search && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                " ",
                "for ",
                /* @__PURE__ */ jsxRuntimeExports.jsxs("em", { children: [
                  '"',
                  search,
                  '"'
                ] })
              ] }),
              activeCategory !== "all" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                " ",
                "in ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: CATEGORY_LABELS[activeCategory] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: handleClear,
                className: "text-xs text-foreground/50 hover:text-accent underline underline-offset-2 transition-colors",
                "data-ocid": "faq-reset",
                children: "Clear filters"
              }
            )
          ]
        }
      ),
      hasResults ? grouped.map(({ category, faqs }, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        FAQGroup,
        {
          category,
          faqs,
          search,
          index: i
        },
        category
      )) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, scale: 0.95 },
          animate: { opacity: 1, scale: 1 },
          className: "text-center py-20",
          "data-ocid": "faq-empty",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "inline-flex items-center justify-center w-20 h-20 bg-card border border-border rounded-full mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { size: 32, className: "text-muted-foreground" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-2xl font-semibold text-foreground mb-2", children: "No questions found" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-foreground/60 mb-2 max-w-sm mx-auto", children: [
              "We couldn't find anything matching",
              " ",
              search && /* @__PURE__ */ jsxRuntimeExports.jsxs("strong", { children: [
                '"',
                search,
                '"'
              ] }),
              ". Try different keywords or browse all categories."
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-foreground/40 text-sm mb-6", children: [
              "Still can't find your answer?",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "a",
                {
                  href: "/contact",
                  className: "text-accent underline underline-offset-2",
                  children: "Contact our experts directly."
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                onClick: handleClear,
                className: "bg-accent text-accent-foreground hover:bg-accent/90",
                "data-ocid": "faq-empty-reset",
                children: "View All Questions"
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 28 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.5 },
          className: "mt-16 rounded-2xl overflow-hidden",
          "data-ocid": "faq-cta",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "gradient-hero px-8 py-10 text-center border border-border/40 rounded-2xl", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "inline-flex items-center justify-center w-14 h-14 rounded-full bg-accent/15 border border-accent/30 mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleHelp, { size: 26, className: "text-accent" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-2xl md:text-3xl font-bold text-foreground mb-3", children: "Still have questions?" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground/65 text-lg mb-8 max-w-xl mx-auto", children: "Our Chartered Accountants are ready to answer your specific queries. Book a consultation or reach out directly." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row items-center justify-center gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "a",
                {
                  href: "tel:+919876543210",
                  className: "inline-flex items-center gap-2.5 bg-card text-foreground hover:bg-card/80 border border-border transition-smooth font-semibold px-6 py-3 rounded-xl",
                  "data-ocid": "faq-cta-phone",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { size: 18, className: "text-accent" }),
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
                  className: "inline-flex items-center gap-2.5 bg-[#25D366] text-white hover:bg-[#1ebe5d] transition-smooth font-semibold px-6 py-3 rounded-xl",
                  "data-ocid": "faq-cta-whatsapp",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { size: 18 }),
                    "WhatsApp Us"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "a",
                {
                  href: "/consultation",
                  className: "inline-flex items-center gap-2.5 bg-accent text-accent-foreground hover:bg-accent/90 transition-smooth font-semibold px-6 py-3 rounded-xl",
                  "data-ocid": "faq-cta-consult",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarCheck, { size: 18 }),
                    "Book Consultation"
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8 grid grid-cols-2 sm:grid-cols-3 divide-x divide-border/40 text-center bg-card/40 rounded-xl border border-border/40", children: [
              { value: "54+", label: "Services Offered" },
              { value: "24 hrs", label: "Response Time" },
              { value: "Hyderabad", label: "Based In" }
            ].map((stat) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "py-5 px-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-xl font-bold text-accent", children: stat.value }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-foreground/50 text-xs mt-0.5", children: stat.label })
            ] }, stat.label)) })
          ] })
        }
      )
    ] }) })
  ] });
}
export {
  FAQPage
};
