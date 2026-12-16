import CollectionEditor from "@/components/admin/CollectionEditor";

export const dynamic = "force-dynamic";

// The giving areas live under their own path because /admin/donations is the
// register of money received.
export default function DonationSchemesPage() {
  return <CollectionEditor name="donations" />;
}
