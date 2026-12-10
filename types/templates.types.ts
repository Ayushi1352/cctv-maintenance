export interface ThemeFonts {
  primary: string;
  display: string;
}

export interface ThemeData {
  fonts: ThemeFonts;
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

export interface PhoneData {
  label: string;
  text: string;
  url: string;
}

export interface HelpCardData {
  icon: string;
  title: string;
  text: string;
  buttonText: string;
  buttonUrl: string;
}

export interface CompanyData {
  logo: string;
  logoLight: string;
  logoAlt: string;
  logoWidth: number;
  logoHeight: number;
  contactItems: ContactItem[];
}

export interface FieldData {
  label: string;
  placeholder: string;
}

export interface MapData {
  title: string;
  url: string;
}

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

export interface HeroSlide {
  id: string;
  title: string;
  titleHighlight: string;
  text: string;
  image: string;
  imageAlt: string;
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
  primaryImage: string;
  primaryImageAlt: string;
  secondaryImage: string;
  secondaryImageAlt: string;
  badge: {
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

export interface WhyData extends HeadingData {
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

export interface RelatedServicesData extends HeadingData {
  serviceIds: string[];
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

export interface BlogGridData {
  featuredLabel: string;
  readMoreText: string;
  pagination: PaginationData;
  items: BlogItem[];
}

export interface BlogBlock {
  id: string;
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

export interface LegalContentData {
  items: { id: string; title: string; paragraphs: string[]; points?: string[] }[];
}

export interface SitemapData extends HeadingData {
  groups: { id: string; icon: string; title: string; links: LinkItem[] }[];
}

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
  Why?: Variants<WhyData>;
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
  RelatedServices?: Variants<RelatedServicesData>;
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

export interface TemplateComponent {
  key: string;
  component: string;
}

export interface SentrovaTemplateData {
  common: CommonData;
  categories: {
    CctvMaintenance: {
      sections: CctvSections;
      templateComponents: {
        [template: string]: {
          shared: Record<string, string>;
          pages: Record<string, { components: TemplateComponent[] }>;
        };
      };
    };
  };
}

export type SectionTone = "main" | "tint" | "dark";

