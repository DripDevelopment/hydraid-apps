export function Icon({ icon }) {
  return (
    <s-box inlineSize="28px" blockSize="28px">
      <s-image
        src={icon}
        alt=""
        aspectRatio="1"
        inlineSize="fill"
        objectFit="contain"
      />
    </s-box>
  );
}
