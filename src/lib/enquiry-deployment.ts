/** Unknown and local build contexts must never enable outbound enquiries. */
export function allowsLiveEnquiries(context: string | undefined): boolean {
  return context === 'production';
}
