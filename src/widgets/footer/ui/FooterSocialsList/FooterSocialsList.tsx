import {SOCIALS_LINKS} from "~/widgets/footer/model/constants/footerLinks";

const FooterSocialsList = () => {
  return (
    <div className="flex gap-8 xl:gap-12">
      {SOCIALS_LINKS.map((socials) => (
        <a key={socials.href} className="hover:opacity-80" href={socials.href} target="_blank" rel="noopener noreferrer">
          <img
            className="aspect-square"
            src={socials.svg}
            alt=""
            width="32"
            height="32"
          />
        </a>
      ))}
    </div>
  );
};

export default FooterSocialsList;
