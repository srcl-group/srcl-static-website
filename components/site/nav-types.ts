/**
 * Navigation data shapes shared by the server layout (which builds the tree)
 * and the client header / mega-menu components. Pure types + an icon-key map,
 * JSX-free so the RSC layout can import them.
 */

export interface NavChild {
  label: string;
  href: string;
  /** lucide icon key, mapped in MegaPanel (server cannot pass components to client). */
  icon?: string;
}

/** Featured promo tile shown alongside the link columns in a mega-menu panel. */
export interface NavFeatured {
  blurb: string;
  cta: string;
  image: string;
  imageAlt: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: readonly NavChild[];
  /** Heading above the link columns (e.g. "Divisions"). */
  columnTitle?: string;
  /** Featured photo tile for the panel. */
  featured?: NavFeatured;
  /** "See all" row beneath the columns. */
  viewAll?: { label: string; href: string };
}
