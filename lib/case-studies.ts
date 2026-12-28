// Maps a project to its long-form case-study blog post.
export const caseStudies: Record<string, string> = {
  "moonlight-ai": "moonlight-ai-trip-planner-chatbot",
  "trripah-mobile-app": "flutter-travel-app-case-study",
  "trripah-crm": "travel-crm-case-study",
  "little-heaven": "childcare-website-crm-case-study",
  campusgo: "placement-management-system-case-study",
  "fido-exim": "export-website-rfq-case-study",
};
export const caseStudyFor = (projectSlug: string) => caseStudies[projectSlug];
