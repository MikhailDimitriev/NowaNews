import HeaderNavigation from "~/widgets/header/ui/HeaderNavigation";

interface HeaderMobileProps {
  state: boolean,
}

const HeaderMobile = ({state}: HeaderMobileProps) => {
  return (
    <div
      id="mobile-navigation"
      className="lg:hidden"
      aria-hidden={!state}
      style={{
        pointerEvents: state ? 'auto' : 'none',
        marginTop: state ? '12px' : '0',
        maxHeight: state ? '500px' : '0',
        opacity: state ? 1 : 0,
        transition: 'all 0.5s cubic-bezier(0.65, 0, 0.35, 1), opacity 0.3s ease',
        overflow: 'hidden',
      }}
    >
      <HeaderNavigation position='burger-menu'/>
    </div>
  );
};

export default HeaderMobile;
