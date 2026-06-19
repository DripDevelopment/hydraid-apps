import { Icon } from "./Icon.jsx";

export function BenefitsDesktop({ usps }) {
  return (
    <s-box background="subdued" borderRadius="large" padding="base large">
      <s-grid gridTemplateColumns="1fr 1fr 1fr" gap="small-100">
        {usps.map((usp) => (
          <s-stack
            key={`${usp.title}-${usp.subtitle}`}
            direction="inline"
            gap="small"
            alignItems="start"
            justifyContent="center"
          >
            <Icon icon={usp.icon} />
            <s-stack gap="none">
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
