export const LOCALES = ["en", "bn"] as const;
export type Locale = (typeof LOCALES)[number];

export function isValidLocale(lang: string): lang is Locale {
  return (LOCALES as readonly string[]).includes(lang);
}

export interface Dict {
  nav: {
    home: string;
    about: string;
    expertise: string;
    projects: string;
    resources: string;
    contact: string;
    cta: string;
    career: string;
    news: string;
    carbon: string;
    gcard: string;
    csrEsgPartnership: string;
    impact: string;
    programsEngagement: string;
    plantScholar: string;
    youthSustainabilityChallenge: string;
    mediaEvents: string;
    surveyEquipment: string;
    courses: string;
    researchPublication: string;
    viewAllDivisions: string;
    viewAllImpact: string;
    allProjects: string;
    vacancies: string;
    howToApply: string;
    internship: string;
    enumeratorPool: string;
    talentPool: string;
    lifeAtSrcl: string;
  };
  hero: {
    titleLines: readonly [string, string];
    subtitle: string;
    lead: string;
    proof: readonly [string, string, string];
    primaryCta: string;
    secondaryCta: string;
  };
  megaMenu: {
    featured: {
      expertise: { blurb: string; cta: string };
      projects: { blurb: string; cta: string };
      resources: { blurb: string; cta: string };
      career: { blurb: string; cta: string };
      impact: { blurb: string; cta: string };
    };
  };
  highlights: {
    eyebrow: string;
    cta: string;
    prevLabel: string;
    nextLabel: string;
  };
  leaders: {
    heading: string;
    quote: string;
    name: string;
    role: string;
    cta: string;
  };
  features: {
    heading: string;
    cards: readonly { title: string; description: string }[];
  };
  quickLinks: {
    heading: string;
    items: readonly { label: string; meta: string }[];
  };
  statsMap: {
    heading: string;
    statLabels: readonly [string, string, string, string];
    map: {
      title: string;
      intro: string;
      nationwideLabel: string;
      projectsIn: string;
      ongoing: string;
      completed: string;
      defaultPrompt: string;
    };
  };
  whoWeAre: {
    headline: string;
    lead: string;
    points: readonly [string, string, string];
  };
  storyVideo: {
    headline: string;
    lead: string;
  };
  services: {
    headline: string;
    lead: string;
    cta: string;
  };
  authority: {
    eyebrow: string;
    headline: string;
    governmentLabel: string;
    partnersLabel: string;
    statLine: string;
    metricLabel: string;
  };
  projects: {
    eyebrow: string;
    headline: string;
    lead: string;
    cta: string;
  };
  impactInitiatives: {
    eyebrow: string;
    headline: string;
    lead: string;
    cta: string;
    plantScholarCard: string;
    plantScholarCardLead: string;
    yscCard: string;
    yscCardLead: string;
    programsCard: string;
    programsCardLead: string;
    csrCard: string;
    csrCardLead: string;
  };
  partners: {
    eyebrow: string;
    headline: string;
    highlightWord: string;
    lead: string;
    filterLabel: string;
  };
  engagements: {
    eyebrow: string;
    headline: string;
    highlightWord: string;
    lead: string;
  };
  sustainability: {
    eyebrow: string;
    headline: string;
  };
  sisters: {
    headline: string;
    lead: string;
  };
  faq: {
    headline: string;
  };
  contactBand: {
    eyebrow: string;
    headline: string;
    lead: string;
    emailCta: string;
    whatsappCta: string;
    responsePromise: string;
  };
  contact: {
    eyebrow: string;
    headline: string;
    lead: string;
    cta: string;
  };
  footer: {
    navigate: string;
    expertise: string;
    impact: string;
    sisters: string;
    copyright: string;
  };
  pages: {
    about: {
      eyebrow: string;
      title: string;
      lead: string;
      orgTitle: string;
      orgLead1: string;
      orgLead2: string;
      missionTitle: string;
      visionTitle: string;
      valuesTitle: string;
      leadershipTitle: string;
      videoHeading: string;
    };
    expertise: {
      eyebrow: string;
      title: string;
      lead: string;
      flagshipTitle: string;
      allTitle: string;
      learnMore: string;
    };
    projects: {
      eyebrow: string;
      title: string;
      lead: string;
      ongoingLabel: string;
      completedLabel: string;
      allLabel: string;
    };
    resources: {
      eyebrow: string;
      title: string;
      lead: string;
    };
    researchPublication: {
      eyebrow: string;
      title: string;
      lead: string;
      fieldLabel: string;
      statusLabel: string;
      viewPublication: string;
    };
    carbon: {
      eyebrow: string;
      title: string;
      lead: string;
      body: string;
    };
    news: {
      eyebrow: string;
      title: string;
      lead: string;
      empty: string;
    };
    career: {
      eyebrow: string;
      title: string;
      lead: string;
      whyJoinHeading: string;
      whyJoinPoints: readonly { title: string; description: string }[];
      vacanciesCard: string;
      vacanciesCardLead: string;
      internshipCard: string;
      internshipCardLead: string;
      enumeratorCard: string;
      enumeratorCardLead: string;
      lifeCard: string;
      lifeCardLead: string;
      howToApplyCard: string;
      howToApplyCardLead: string;
      talentPoolCard: string;
      talentPoolCardLead: string;
      faqHeading: string;
    };
    vacancies: {
      eyebrow: string;
      title: string;
      lead: string;
      empty: string;
      filterAllLabel: string;
      viewDetails: string;
      jobTypeLabel: string;
      locationLabel: string;
      deadlineLabel: string;
    };
    jobDetails: {
      departmentLabel: string;
      locationLabel: string;
      jobTypeLabel: string;
      deadlineLabel: string;
      experienceLabel: string;
      responsibilitiesHeading: string;
      qualificationsHeading: string;
      requiredSkillsHeading: string;
      preferredSkillsHeading: string;
      documentsHeading: string;
      applyHeading: string;
      backToVacancies: string;
    };
    internship: {
      eyebrow: string;
      title: string;
      lead: string;
      areas: readonly { area: string; work: string }[];
    };
    enumeratorPool: {
      eyebrow: string;
      title: string;
      lead: string;
      roles: readonly string[];
      ctaHeading: string;
    };
    talentPool: {
      eyebrow: string;
      title: string;
      lead: string;
    };
    lifeAtSrcl: {
      eyebrow: string;
      title: string;
      lead: string;
      sections: readonly { title: string; body: string }[];
    };
    applicationForm: {
      fullNameLabel: string;
      emailLabel: string;
      phoneLabel: string;
      areaOfInterestLabel: string;
      highestDegreeLabel: string;
      experienceLevelLabel: string;
      cvLabel: string;
      portfolioLabel: string;
      messageLabel: string;
      submitLabel: string;
      stubbedNotice: string;
      requiredError: string;
      emailError: string;
    };
    howToApply: {
      eyebrow: string;
      title: string;
      lead: string;
      steps: readonly string[];
      cta: string;
    };
    gcard: {
      eyebrow: string;
      title: string;
      lead: string;
      body: string;
      download: string;
    };
    csrEsgPartnership: {
      eyebrow: string;
      title: string;
      lead: string;
      whyPartnerHeading: string;
      whyPartnerBody: string;
      partnershipAreasHeading: string;
      partnershipAreasLead: string;
      initiativeTitle: string;
      plantScholarSponsorshipTitle: string;
      plantScholarSponsorshipBody: string;
      yscSponsorshipTitle: string;
      yscSponsorshipBody: string;
      trainingSponsorshipTitle: string;
      trainingSponsorshipBody: string;
      impactReportingTitle: string;
      impactReportingBody: string;
      mediaVisibilityTitle: string;
      mediaVisibilityBody: string;
      contactHeading: string;
      backToHub: string;
    };
    partnershipForm: {
      nameLabel: string;
      organisationLabel: string;
      emailLabel: string;
      messageLabel: string;
      submitLabel: string;
      requiredError: string;
      emailError: string;
    };
    programsEngagement: {
      eyebrow: string;
      title: string;
      lead: string;
      filterAllLabel: string;
      dateVenueLabel: string;
      objectiveLabel: string;
      participantsLabel: string;
      mediaLabel: string;
      impactLabel: string;
    };
    impactCommon: {
      comingSoonLabel: string;
    };
    plantScholar: {
      eyebrow: string;
      title: string;
      titleBn: string;
      heroHeadline: string;
      lead: string;
      badgeLaunched: string;
      badgeVenue: string;
      badgeMedia: string;
      organizedByLabel: string;
      coOrganizedByLabel: string;
      becomePartnerCta: string;
      viewMediaCoverageCta: string;
      mediaStripHeading: string;
      whyHeading: string;
      launchEventHeading: string;
      launchEventBody: string;
      howItWorksHeading: string;
      monitoringHeading: string;
      monitoringBody: string;
      monitoringCta: string;
      trackingHeading: string;
      impactModelHeading: string;
      sdgHeading: string;
      sdgLead: string;
      galleryHeading: string;
      mediaCoverageHeading: string;
      mediaFilterAllLabel: string;
      readCoverageCta: string;
      watchVideoCta: string;
      pressKitHeading: string;
      pressReleaseVideoCta: string;
      eventReportCta: string;
      partnerHeading: string;
      partnerBody: string;
      partnerCta: string;
    };
    youthSustainabilityChallenge: {
      eyebrow: string;
      title: string;
      lead: string;
      heroExploreCategoriesLabel: string;
      heroViewWinnersLabel: string;
      objectivesHeading: string;
      objectivesBody: string;
      whyMattersHeading: string;
      howItWorksHeading: string;
      howItWorksBody: string;
      categoriesHeading: string;
      previousEditionsHeading: string;
      edition2025Title: string;
      edition2025Blurb: string;
      edition2026Title: string;
      edition2026Blurb: string;
      applicationHeading: string;
      applicationBody: string;
      mediaStripHeading: string;
      partnersHeading: string;
      partnersBody: string;
      partnerCtaLabel: string;
    };
    yscYear2025: {
      title: string;
      theme: string;
      timelineHeading: string;
      timelineBody: string;
      statsHeading: string;
      juryHeading: string;
      finalistsHeading: string;
      winnersHeading: string;
      awardCeremonyHeading: string;
      awardCeremonyBody: string;
      awardsHeading: string;
      galleryHeading: string;
      mediaHeading: string;
      impactSummaryHeading: string;
    };
    yscYear2026: {
      title: string;
      theme: string;
      timelineHeading: string;
      timelineBody: string;
      statsHeading: string;
      juryHeading: string;
      finalistsHeading: string;
      winnersHeading: string;
      awardCeremonyHeading: string;
      awardCeremonyBody: string;
      galleryHeading: string;
      mediaHeading: string;
      impactSummaryHeading: string;
    };
    mediaEvents: {
      eyebrow: string;
      title: string;
      lead: string;
      pressReleasesHeading: string;
      newsCoverageHeading: string;
      photoGalleryHeading: string;
      videoGalleryHeading: string;
      guestSpeechesHeading: string;
      eventReportsHeading: string;
      socialMediaHeading: string;
    };
    impactOverview: {
      title: string;
      lead: string;
      pillarsHeading: string;
      pillars: readonly { title: string; description: string }[];
      numbersHeading: string;
      cardsHeading: string;
      plantScholarCard: string;
      plantScholarCardLead: string;
      yscCard: string;
      yscCardLead: string;
      programsCard: string;
      programsCardLead: string;
      csrCard: string;
      csrCardLead: string;
    };
    contact: {
      eyebrow: string;
      title: string;
      lead: string;
      namePlaceholder: string;
      orgPlaceholder: string;
      messagePlaceholder: string;
      submitLabel: string;
    };
    expertiseSlug: {
      relatedTitle: string;
      viewAllLabel: string;
    };
    projectSlug: {
      clientLabel: string;
      locationLabel: string;
      statusLabel: string;
      statusOngoing: string;
      statusCompleted: string;
      relatedTitle: string;
      viewAllLabel: string;
    };
  };
  notFound: {
    eyebrow: string;
    title: string;
    lead: string;
    home: string;
    projects: string;
  };
}

export async function getDictionary(lang: Locale): Promise<Dict> {
  if (lang === "bn") {
    const { dict } = await import("./bn");
    return dict;
  }
  const { dict } = await import("./en");
  return dict;
}
