import { policies } from "@/content/policies";
import { site } from "@/content/site";
type PolicyKey = keyof typeof policies;
export default function PolicyPage({ policyKey }: { policyKey: PolicyKey }) { const policy = policies[policyKey]; return <main className="policy-page"><a href={`${site.basePath}/`}>← Back to the website</a><p className="section-kicker">POLICY INFORMATION</p><h1>{policy.title}</h1><span className="policy-status">{policy.status.replaceAll("-", " ")}</span><p className="policy-body">{policy.body}</p><p>This page is an internal-completion placeholder and is not a definitive commercial or legal promise. Online purchasing must remain disabled until this policy is reviewed and approved.</p></main>; }
