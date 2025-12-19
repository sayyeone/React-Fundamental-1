import Logo from "./Logo";

const Header = (props) => {
  console.log("props", props);

  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "16px 32px",
        backgroundColor: "#606b7eff",
        color: "white",
      }}
    >
      <Logo logoName={props.logoName} />

      <nav style={{ display: "flex", gap: "32px" }}>
        <span>{props.list.aboutUs}</span>
        <span>{props.list.contactUs}</span>
      </nav>
    </header>
  );
};

export default Header;
