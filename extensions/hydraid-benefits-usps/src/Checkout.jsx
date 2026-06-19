import "@shopify/ui-extensions/preact";
import {
  useAttributeValues,
  useCartLines,
  useCurrency,
  useLocalizationCountry,
} from "@shopify/ui-extensions/checkout/preact";
import { render } from "preact";
import { ICONS } from "./icons.js";
import { BenefitsDesktop } from "./BenefitsDesktop.jsx";
import { BenefitsMobile } from "./BenefitsMobile.jsx";

const CART_ATTRIBUTE_KEY = "_hyd-258-app";

const DEFAULT_USPS = [
  {
    title: "4,7/5",
    subtitle: "bewertet",
    icon: ICONS.star,
  },
  {
    title: "2-4 Tage",
    subtitle: "Lieferzeit",
    icon: ICONS.delivery,
  },
  {
    title: "Made in",
    subtitle: "Germany",
    icon: ICONS.germany,
  },
];

export default function extension() {
  render(<BenefitsSection />, document.body);
}

function BenefitsSection() {
  const [benefitsFlag] = useAttributeValues([CART_ATTRIBUTE_KEY]);
  const cartLines = useCartLines();
  const currency = useCurrency();
  const country = useLocalizationCountry();
  const settings = shopify.settings.value;

  const isGermany = country?.isoCode === "DE";
  const isEUR = currency.isoCode === "EUR";

  if (
    !isGermany ||
    !isEUR ||
    cartLines.length === 0 ||
    benefitsFlag !== "true"
  ) {
    return null;
  }

  const usps = DEFAULT_USPS.map((fallback, index) => {
    const position = index + 1;

    return {
      title:
        settings[`usp_${position}_title`]?.trim() || fallback.title,
      subtitle:
        settings[`usp_${position}_subtitle`]?.trim() || fallback.subtitle,
      icon: settings[`usp_${position}_icon`]?.trim() || fallback.icon,
    };
  });

  return (
    <s-query-container>
      <s-box display="@container (inline-size > 400px) none, auto">
        <BenefitsMobile usps={usps} />
      </s-box>
      <s-box display="@container (inline-size > 400px) auto, none">
        <BenefitsDesktop usps={usps} />
      </s-box>
    </s-query-container>
  );
}
