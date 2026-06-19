import { Icon } from "./Icon.jsx";

export function BenefitsMobile({ usps }) {
  return (
    <s-box background="subdued" borderRadius="large" padding="small-200 base">
      <s-grid
        gridTemplateColumns="1fr 1fr 1fr"
        gap="small-100"
        justifyItems="center"
      >
        {usps.map((usp) => (
          <s-stack
            key={`${usp.title}-${usp.subtitle}`}
            direction="block"
            gap="small"
            alignItems="center"
            inlineSize="fill"
          >
            <Icon icon={usp.icon} />
            <s-stack gap="none" alignItems="center" inlineSize="fill">
              <s-text type="strong">{usp.title}</s-text>
              <s-text type="small" color="subdued">
                {usp.subtitle}
              </s-text>
            </s-stack>
          </s-stack>
        ))}
      </s-grid>
    </s-box>
  );
}
