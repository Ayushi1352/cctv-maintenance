import type { CSSProperties, ElementType, ReactNode } from "react";

/* ---------- Shared building blocks ---------- */

export interface ThemeFonts {
  primary: string;
  display: string;
}

export interface ThemeData {
  fonts: ThemeFonts;
}

/** The font variables set on <html> from templates.json */
export interface ThemeFontVariables extends CSSProperties {
  "--font-primary": string;
  "--font-display": string;
}

export interface SiteMetadataData {
  title: string;
  description: string;
  lang: string;
  siteName: string;
}

export interface SeoData {
  title: string;
  description: string;
}

export interface LinkItem {
  id: string;
  label: string;
  url: string;
}

export interface ButtonData {
  text: string;
  url: string;
}

/** A section's label, its title (the highlighted words in amber) and the text under it */
export interface HeadingData {
  label: string;
  title: string;
  titleHighlight: string;
  text?: string;
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
}

export interface IconStatItem {
  id: string;
  icon: string;
  label: string;
  value: string;
}

export interface IconCardItem {
  id: string;
  icon: string;
  title: string;
  text: string;
}

export interface OptionItem {
  id: string;
  label: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export interface ContactItem {
  id: string;
  icon: string;
  title: string;
  lines: string[];
  url?: string;
}

export interface SocialLink {
  id: string;
  icon: string;
  label: string;
  url: string;
}

/** A phone number with a line above it */
export interface PhoneData {
  label: string;
  text: string;
  url: string;
}

/** The card beside a section that sends people on (FAQ, blog sidebar) */
export interface HelpCardData {
  icon: string;
  title: string;
  text: string;
  buttonText: string;
  buttonUrl: string;
}

export interface CompanyData {
  logo: string;
  /** the same logo with white words, for dark backgrounds */
  logoLight: string;
  logoAlt: string;
  logoWidth: number;
  logoHeight: number;
  contactItems: ContactItem[];
}

/** A form field's label and the hint inside it */
export interface FieldData {
  label: string;
  placeholder: string;
}

export interface MapData {
  title: string;
  url: string;
}

/* ---------- Common: header, footer, breadcrumb ---------- */

export interface TopBarItem {
  id: string;
  icon: string;
  text: string;
  url?: string;
}

export interface HeaderData {
  logoUrl: string;
  homeLabel: string;
  mainNavLabel: string;
  mobileNavLabel: string;
  openMenuLabel: string;
  closeMenuLabel: string;
  navLinks: LinkItem[];
  buttonText: string;
  buttonUrl: string;
  topBar: {
    items: TopBarItem[];
    emergencyText: string;
    emergencyUrl: string;
    emergencyIcon: string;
  };
}

export interface FooterLinkGroup {
  id: string;
  title: string;
  linkIds: string[];
}

export interface FooterData {
  banner: {
    icon: string;
    title: string;
    text: string;
    buttonText: string;
    buttonUrl: string;
  };
  description: string;
  socialLabel: string;
  socialLinks: SocialLink[];
  /** pages the footer lists that are not in the header menu */
  extraLinks: LinkItem[];
  linkGroups: FooterLinkGroup[];
  contactTitle: string;
  contactIds: string[];
  bottomLinks: LinkItem[];
  copyrightText: string;
  poweredBy: { text: string; label: string; url: string };
}

export interface BreadcrumbPath {
  id: string;
  label: string;
  url?: string;
}

export interface BreadcrumbData {
  title: string;
  seo: SeoData;
  paths: BreadcrumbPath[];
}

export interface GlobalUIData {
  breadcrumbLabel: string;
  breadcrumbImage: string;
  breadcrumbImageAlt: string;
  breadcrumbSeparatorIcon: string;
}

export interface NotFoundData {
  code: string;
  label: string;
  title: string;
  titleHighlight: string;
  text: string;
  image: string;
  imageAlt: string;
  primaryButton: ButtonData;
  secondaryButton: ButtonData;
  seo: SeoData;
}

/* ---------- Home ---------- */

export interface HeroSlide {
  id: string;
  title: string;
  titleHighlight: string;
  text: string;
  image: string;
  imageAlt: string;
  /** the camera name on the slide's REC tag */
  camera: string;
}

export interface HeroData {
  label: string;
  slides: HeroSlide[];
  primaryButton: ButtonData;
  secondaryButton: ButtonData;
  previousLabel: string;
  nextLabel: string;
  showLabel: string;
}

export interface AboutUsData extends HeadingData {
  id: string;
  image: string;
  imageAlt: string;
  secondaryImage: string;
  secondaryImageAlt: string;
  experience: {
    value: string;
    label: string;
  };
  features: IconCardItem[];
  buttonText: string;
  buttonUrl: string;
  founder: {
    name: string;
    role: string;
    initials: string;
  };
}

export interface ServiceItem {
  id: string;
  icon: string;
  title: string;
  text: string;
  image: string;
  imageAlt: string;
  url: string;
  categories: string[];
}

/** Page numbers under a long grid: the labels read out by screen readers */
export interface PaginationData {
  label: string;
  previousLabel: string;
  nextLabel: string;
  pageLabel: string;
}

export interface ServicesData extends HeadingData {
  detailsText: string;
  filters?: OptionItem[];
  filterLabel?: string;
  pagination?: PaginationData;
  buttonText?: string;
  buttonUrl?: string;
  items: ServiceItem[];
}

export interface StatsData {
  image: string;
  imageAlt: string;
  items: { id: string; value: number; suffix: string; label: string; text: string }[];
}

export interface ProcessData extends HeadingData {
  steps: IconCardItem[];
}

export interface PlanItem {
  id: string;
  icon: string;
  name: string;
  text: string;
  cameras: string;
  monthlyPrice: number;
  yearlyPrice: number;
  features: string[];
  buttonText: string;
  buttonUrl: string;
  popular: boolean;
}

export interface PlansData extends HeadingData {
  monthlyLabel: string;
  yearlyLabel: string;
  saveLabel: string;
  monthlyPeriod: string;
  yearlyPeriod: string;
  currency: string;
  popularLabel: string;
  note: string;
  plans: PlanItem[];
}

export interface WhyChooseUsData extends HeadingData {
  image: string;
  imageAlt: string;
  chip: string;
  badge: {
    value: string;
    label: string;
  };
  items: IconCardItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  location: string;
  category: string;
  categoryLabel: string;
  image: string;
  imageAlt: string;
  url: string;
}

export interface ProjectsData extends HeadingData {
  detailsText: string;
  filters?: OptionItem[];
  filterLabel?: string;
  pagination?: PaginationData;
  buttonText?: string;
  buttonUrl?: string;
  items: ProjectItem[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  image: string;
  imageAlt: string;
  text: string;
  stars: number;
  service: string;
}

export interface TestimonialsData extends HeadingData {
  rating: number;
  ratingText: string;
  chooseLabel: string;
  showLabel: string;
  previousLabel: string;
  nextLabel: string;
  items: TestimonialItem[];
}

export interface FaqData extends HeadingData {
  categories?: OptionItem[];
  items: FaqItem[];
  help: HelpCardData;
}

export interface BlogItem {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  category: string;
  date: string;
  readTime: string;
  url: string;
}

export interface BlogsData extends HeadingData {
  readMoreText: string;
  buttonText?: string;
  buttonUrl?: string;
  items: BlogItem[];
}

export interface CtaData extends HeadingData {
  image: string;
  imageAlt: string;
  primaryButton: ButtonData;
  secondaryButton: ButtonData;
  phone: {
    icon: string;
    label: string;
    text: string;
    url: string;
  };
}

/* ---------- About, team, company ---------- */

export interface FeaturesData extends HeadingData {
  items: IconCardItem[];
  note?: string;
}

export interface TimelineData extends HeadingData {
  items: { id: string; year: string; title: string; text: string }[];
}

export interface CertificationsData extends HeadingData {
  image: string;
  imageAlt: string;
  badge: string;
  items: IconCardItem[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  imageAlt: string;
  socials: SocialLink[];
}

export interface TeamData extends HeadingData {
  buttonText?: string;
  buttonUrl?: string;
  items: TeamMember[];
}

/* ---------- Services ---------- */

export interface ServiceOverviewData extends HeadingData {
  paragraphs: string[];
  points: string[];
  highlights: StatItem[];
  sidebar: {
    servicesTitle: string;
    help: {
      icon: string;
      title: string;
      text: string;
      phone: ButtonData;
      buttonText: string;
      buttonUrl: string;
    };
  };
}

export interface ChecklistGroup {
  id: string;
  icon: string;
  title: string;
  items: string[];
}

export interface ChecklistData extends HeadingData {
  checksLabel: string;
  groups: ChecklistGroup[];
}

export interface BeforeAfterData extends HeadingData {
  beforeImage: string;
  beforeImageAlt: string;
  afterImage: string;
  afterImageAlt: string;
  beforeLabel: string;
  afterLabel: string;
  handleLabel: string;
  stats: IconStatItem[];
}

export interface VisitStepsData extends HeadingData {
  image: string;
  imageAlt: string;
  items: { id: string; time: string; icon: string; title: string; text: string }[];
}

export interface IndustryItem {
  id: string;
  icon: string;
  label: string;
  title: string;
  text: string;
  image: string;
  imageAlt: string;
  challenges: string[];
  solutions: string[];
  stat: { value: string; label: string };
}

export interface IndustriesData extends HeadingData {
  challengesTitle: string;
  solutionsTitle: string;
  buttonText: string;
  buttonUrl: string;
  items: IndustryItem[];
}

/* ---------- Projects, gallery, reviews ---------- */

export interface ProjectDetailData extends HeadingData {
  image: string;
  imageAlt: string;
  blocks: IconCardItem[];
  results: StatItem[];
  timeline: {
    title: string;
    items: { id: string; icon: string; when: string; title: string; text: string }[];
  };
  quote: { text: string; name: string; role: string };
  info: { title: string; items: IconStatItem[] };
  buttonText: string;
  buttonUrl: string;
}

export interface GalleryItem {
  id: string;
  category: string;
  title: string;
  image: string;
  imageAlt: string;
}

export interface GalleryData extends HeadingData {
  filterLabel: string;
  /** the first filter shows every photo */
  filters: OptionItem[];
  openLabel: string;
  closeLabel: string;
  previousLabel: string;
  nextLabel: string;
  counterLabel: string;
  pagination: PaginationData;
  items: GalleryItem[];
}

export interface ReviewsData extends HeadingData {
  items: TestimonialItem[];
}

/* ---------- Forms ---------- */

export interface FormMessages {
  button: string;
  sending: string;
  successTitle: string;
  success: string;
  closeLabel: string;
}

export interface EnquiryFormData extends FormMessages {
  fields: { name: FieldData; email: FieldData; phone: FieldData; service: FieldData; message: FieldData };
  serviceOptions: string[];
}

export interface ContactData extends HeadingData {
  id: string;
  info: HeadingData;
  map: MapData;
}

export interface OpeningItem {
  id: string;
  title: string;
  text: string;
  facts: { id: string; icon: string; text: string }[];
  duties: string[];
  needs: string[];
}

export interface OpeningsData extends HeadingData {
  countLabel: string;
  dutiesTitle: string;
  needsTitle: string;
  buttonText: string;
  buttonUrl: string;
  items: OpeningItem[];
}

export interface CareerFormData extends HeadingData, FormMessages {
  id: string;
  image: string;
  imageAlt: string;
  steps: OptionItem[];
  form: { title: string };
  fields: {
    name: FieldData;
    email: FieldData;
    phone: FieldData;
    role: FieldData;
    experience: FieldData;
    link: FieldData;
    message: FieldData;
  };
  roleOptions: string[];
  experienceOptions: string[];
}

export interface NewsletterData extends HeadingData {
  emailLabel: string;
  placeholder: string;
  buttonText: string;
  note: string;
  sending: string;
  successTitle: string;
  success: string;
  closeLabel: string;
}

export interface QuoteSteps extends HeadingData {
  items: IconCardItem[];
  phoneText: string;
}

export interface QuoteData extends HeadingData, FormMessages {
  steps: QuoteSteps;
  fields: { name: FieldData; phone: FieldData; email: FieldData; property: FieldData; service: FieldData; cameras: FieldData };
  propertyOptions: string[];
  serviceOptions: string[];
}

/* ---------- Help pages ---------- */

export interface EmergencyData extends HeadingData {
  call: PhoneData;
  whatsapp: ButtonData;
  times: { title: string; items: StatItem[] };
  image: string;
  imageAlt: string;
  badge: { value: string; label: string };
}

export interface AuditData extends HeadingData {
  points: string[];
  buttonText: string;
  buttonUrl: string;
  report: {
    image: string;
    imageAlt: string;
    label: string;
    title: string;
    site: string;
    scoreLabel: string;
    items: { id: string; icon: string; label: string; score: number }[];
    /** what the green, amber and red bars mean */
    legend: string[];
  };
}

export interface BrandsData extends HeadingData {
  inStockLabel: string;
  onOrderLabel: string;
  note: string;
  items: { id: string; name: string; products: string[]; inStock: boolean }[];
}

export interface MonitoringData extends HeadingData {
  points: string[];
  buttonText: string;
  buttonUrl: string;
  onlineLabel: string;
  offlineLabel: string;
  feeds: { id: string; name: string; image: string; imageAlt: string; online: boolean }[];
  alertsTitle: string;
  alerts: { id: string; icon: string; text: string; time: string }[];
}

export interface AreasData extends HeadingData {
  regions: { id: string; icon: string; name: string; response: string; cities: string[] }[];
  map: MapData;
  facts: StatItem[];
}

export interface SupportChannelsData extends HeadingData {
  items: { id: string; icon: string; title: string; text: string; linkText: string; url: string }[];
}

export interface WarrantyList {
  title: string;
  items: string[];
  note: string;
}

export interface WarrantyData extends HeadingData {
  covered: WarrantyList;
  excluded: WarrantyList;
  periods: { title: string; items: StatItem[]; note: string };
}

/* ---------- Blog ---------- */

export interface BlogGridData {
  featuredLabel: string;
  readMoreText: string;
  pagination: PaginationData;
  items: BlogItem[];
}

export interface BlogBlock {
  id: string;
  /** "heading", "paragraph", "quote" or "list" */
  type: string;
  text?: string;
  items?: string[];
}

export interface BlogDetailData {
  category: string;
  date: string;
  readTime: string;
  title: string;
  image: string;
  imageAlt: string;
  blocks: BlogBlock[];
  tagsLabel: string;
  tags: string[];
  author: { name: string; role: string; image: string; imageAlt: string };
  shareLabel: string;
  shareLinks: SocialLink[];
  sidebar: {
    categoriesTitle: string;
    categories: { id: string; label: string; count: number; url: string }[];
    recentTitle: string;
    recent: { id: string; title: string; date: string; image: string; imageAlt: string; url: string }[];
    help: HelpCardData;
  };
}

/* ---------- Legal, sitemap ---------- */

export interface LegalContentData {
  items: { id: string; title: string; paragraphs: string[]; points?: string[] }[];
}

export interface SitemapData extends HeadingData {
  groups: { id: string; icon: string; title: string; links: LinkItem[] }[];
}

/* ---------- Template data (templates.json) ---------- */

export interface Variants<T> {
  variants?: Record<string, T | undefined>;
}

export interface CommonData {
  theme: ThemeData;
  metadata: SiteMetadataData;
  globalUI: GlobalUIData;
  company: CompanyData;
  Footer: FooterData;
  aboutBreadcrumb?: BreadcrumbData;
  servicesBreadcrumb?: BreadcrumbData;
  serviceDetailBreadcrumb?: BreadcrumbData;
  plansBreadcrumb?: BreadcrumbData;
  howItWorksBreadcrumb?: BreadcrumbData;
  industriesBreadcrumb?: BreadcrumbData;
  projectsBreadcrumb?: BreadcrumbData;
  projectDetailBreadcrumb?: BreadcrumbData;
  galleryBreadcrumb?: BreadcrumbData;
  teamBreadcrumb?: BreadcrumbData;
  careersBreadcrumb?: BreadcrumbData;
  testimonialsBreadcrumb?: BreadcrumbData;
  faqBreadcrumb?: BreadcrumbData;
  blogBreadcrumb?: BreadcrumbData;
  blogDetailBreadcrumb?: BreadcrumbData;
  contactBreadcrumb?: BreadcrumbData;
  emergencyBreadcrumb?: BreadcrumbData;
  auditBreadcrumb?: BreadcrumbData;
  brandsBreadcrumb?: BreadcrumbData;
  monitoringBreadcrumb?: BreadcrumbData;
  areasBreadcrumb?: BreadcrumbData;
  quoteBreadcrumb?: BreadcrumbData;
  supportBreadcrumb?: BreadcrumbData;
  warrantyBreadcrumb?: BreadcrumbData;
  privacyBreadcrumb?: BreadcrumbData;
  termsBreadcrumb?: BreadcrumbData;
  cookieBreadcrumb?: BreadcrumbData;
  sitemapBreadcrumb?: BreadcrumbData;
}

export interface CctvSections {
  Header?: Variants<HeaderData>;
  Hero?: Variants<HeroData>;
  AboutUs?: Variants<AboutUsData>;
  Services?: Variants<ServicesData>;
  Stats?: Variants<StatsData>;
  Process?: Variants<ProcessData>;
  Plans?: Variants<PlansData>;
  WhyChooseUs?: Variants<WhyChooseUsData>;
  Projects?: Variants<ProjectsData>;
  Testimonials?: Variants<TestimonialsData>;
  Faq?: Variants<FaqData>;
  Blogs?: Variants<BlogsData>;
  Cta?: Variants<CtaData>;
  Features?: Variants<FeaturesData>;
  Timeline?: Variants<TimelineData>;
  Certifications?: Variants<CertificationsData>;
  Team?: Variants<TeamData>;
  ServiceOverview?: Variants<ServiceOverviewData>;
  Checklist?: Variants<ChecklistData>;
  BeforeAfter?: Variants<BeforeAfterData>;
  RelatedServices?: Variants<HeadingData>;
  VisitSteps?: Variants<VisitStepsData>;
  Industries?: Variants<IndustriesData>;
  ProjectDetail?: Variants<ProjectDetailData>;
  Gallery?: Variants<GalleryData>;
  Reviews?: Variants<ReviewsData>;
  EnquiryForm?: Variants<EnquiryFormData>;
  Contact?: Variants<ContactData>;
  Openings?: Variants<OpeningsData>;
  CareerForm?: Variants<CareerFormData>;
  Newsletter?: Variants<NewsletterData>;
  Quote?: Variants<QuoteData>;
  Emergency?: Variants<EmergencyData>;
  Audit?: Variants<AuditData>;
  Brands?: Variants<BrandsData>;
  Monitoring?: Variants<MonitoringData>;
  Areas?: Variants<AreasData>;
  SupportChannels?: Variants<SupportChannelsData>;
  Warranty?: Variants<WarrantyData>;
  BlogGrid?: Variants<BlogGridData>;
  BlogDetail?: Variants<BlogDetailData>;
  LegalContent?: Variants<LegalContentData>;
  Sitemap?: Variants<SitemapData>;
  NotFound?: Variants<NotFoundData>;
}

export interface SentrovaTemplateData {
  common: CommonData;
  categories: {
    CctvMaintenance: {
      sections: CctvSections;
    };
  };
  /** which sections, in order, each page is built from */
  templateComponents: Record<string, string[]>;
}

/* ---------- Component props ---------- */

export type SectionTone = "main" | "tint" | "dark";

export interface HeaderProps {
  data?: HeaderData;
  company: CompanyData;
}

export interface FooterProps {
  data: FooterData;
  company: CompanyData;
  links: LinkItem[];
}

export interface BreadcrumbProps {
  data?: BreadcrumbData;
  globalUI: GlobalUIData;
}

export interface LogoProps {
  company: CompanyData;
  className?: string;
  /** "light" for the white-letter logo on graphite, "dark" for the dark one on white */
  tone?: "light" | "dark";
}

export interface SectionLabelProps {
  label: string;
  light?: boolean;
  center?: boolean;
}

export interface SectionHeadingProps {
  label: string;
  title: string;
  titleHighlight?: string;
  text?: string;
  align?: "left" | "center";
  /** "light" on graphite bands, "dark" (the default) on white and grey ones */
  tone?: "light" | "dark";
  as?: ElementType;
  className?: string;
}

export interface StarsProps {
  count: number;
  max?: number;
  className?: string;
}

export interface ScrollToTopProps {
  children: ReactNode;
}

export interface PaginationProps {
  data: PaginationData;
  current: number;
  count: number;
  onChange: (page: number) => void;
}

export interface FilterPillsProps {
  filters: OptionItem[];
  active: string;
  label: string;
  onChoose: (id: string) => void;
  className?: string;
}

export interface FormFieldProps {
  id: string;
  name: string;
  field: FieldData;
  type?: string;
  options?: string[];
  rows?: number;
  autoComplete?: string;
  optional?: boolean;
  dark?: boolean;
  className?: string;
}

export interface SubmitButtonProps {
  sending: boolean;
  text: string;
  sendingText: string;
  className?: string;
}

export interface FormSuccessProps {
  name: string;
  title: string;
  message: string;
  leaving: boolean;
  visibleFor: number;
  onClose: () => void;
  closeLabel: string;
  className?: string;
}

export interface SpinnerProps {
  className?: string;
}

export interface CompareSliderProps {
  firstImage: string;
  firstImageAlt: string;
  secondImage: string;
  secondImageAlt: string;
  firstLabel: string;
  secondLabel: string;
  handleLabel: string;
  className?: string;
}

export interface ServiceCardProps {
  item: ServiceItem;
  detailsText: string;
}

export interface ServicesFilterProps {
  items: ServiceItem[];
  filters: OptionItem[];
  filterLabel: string;
  detailsText: string;
  pagination?: PaginationData;
}

export interface ProjectCardProps {
  item: ProjectItem;
  detailsText: string;
}

export interface ProjectsFilterProps {
  items: ProjectItem[];
  filters: OptionItem[];
  filterLabel: string;
  detailsText: string;
  pagination?: PaginationData;
}

export interface BlogCardProps {
  item: BlogItem;
  readMoreText: string;
}

export interface HeroSectionProps {
  data?: HeroData;
}

export interface AboutUsProps {
  data?: AboutUsData;
  showButton?: boolean;
}

export interface ServicesProps {
  data?: ServicesData;
}

export interface StatsProps {
  data?: StatsData;
}

export interface ProcessProps {
  data?: ProcessData;
  tone?: SectionTone;
}

export interface PlansProps {
  data?: PlansData;
  tone?: SectionTone;
}

export interface WhyChooseUsProps {
  data?: WhyChooseUsData;
}

export interface ProjectsProps {
  data?: ProjectsData;
  tone?: SectionTone;
}

export interface TestimonialsProps {
  data?: TestimonialsData;
}

export interface FaqProps {
  data?: FaqData;
  tone?: SectionTone;
}

export interface BlogsProps {
  data?: BlogsData;
  tone?: SectionTone;
}

export interface CtaProps {
  data?: CtaData;
  tone?: SectionTone;
}

export interface FeaturesProps {
  data?: FeaturesData;
  tone?: SectionTone;
  columns?: 3 | 4;
}

export interface TimelineProps {
  data?: TimelineData;
  tone?: SectionTone;
}

export interface CertificationsProps {
  data?: CertificationsData;
}

export interface TeamProps {
  data?: TeamData;
  /** show only the first few members (the about page) */
  limit?: number;
  tone?: SectionTone;
}

export interface ServiceOverviewProps {
  data?: ServiceOverviewData;
  /** the service the page is about: its photo and icon */
  service?: ServiceItem;
  /** every service, for the sidebar's list */
  services?: ServiceItem[];
}

export interface ChecklistProps {
  data?: ChecklistData;
  tone?: SectionTone;
}

export interface BeforeAfterProps {
  data?: BeforeAfterData;
  tone?: SectionTone;
}

export interface RelatedServicesProps {
  heading?: HeadingData;
  ids?: string[];
  services?: ServiceItem[];
  detailsText: string;
  tone?: "main" | "tint";
}

export interface VisitStepsProps {
  data?: VisitStepsData;
  tone?: SectionTone;
}

export interface IndustriesProps {
  data?: IndustriesData;
}

export interface ProjectDetailProps {
  data?: ProjectDetailData;
}

export interface GalleryProps {
  data?: GalleryData;
}

export interface ReviewsProps {
  data?: ReviewsData;
}

export interface EnquiryFormProps {
  data?: EnquiryFormData;
}

export interface ContactProps {
  data?: ContactData;
  form?: EnquiryFormData;
  company: CompanyData;
}

export interface OpeningsProps {
  data?: OpeningsData;
}

export interface CareerFormProps {
  data?: CareerFormData;
}

export interface NewsletterProps {
  data?: NewsletterData;
}

export interface QuoteProps {
  data?: QuoteData;
  company?: CompanyData;
}

export interface EmergencyProps {
  data?: EmergencyData;
}

export interface AuditProps {
  data?: AuditData;
}

export interface BrandsProps {
  data?: BrandsData;
}

export interface MonitoringProps {
  data?: MonitoringData;
}

export interface AreasProps {
  data?: AreasData;
}

export interface SupportChannelsProps {
  data?: SupportChannelsData;
}

export interface WarrantyProps {
  data?: WarrantyData;
}

export interface BlogGridProps {
  data?: BlogGridData;
}

export interface BlogDetailProps {
  data?: BlogDetailData;
}

export interface LegalContentProps {
  data?: LegalContentData;
}

export interface SitemapProps {
  data?: SitemapData;
}

export interface NotFoundProps {
  data?: NotFoundData;
}

export interface IconProps {
  name: string;
  className?: string;
}
