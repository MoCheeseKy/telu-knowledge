/**
 * Representasi satu aturan komunitas beserta deskripsinya.
 */
export interface ForumRuleItem {
  id: number;
  title: string;
  description: string;
}

/**
 * Properti untuk komponen daftar aturan komunitas bergaya akordeon.
 */
export interface ForumRulesListProps {
  rules: ForumRuleItem[];
  className?: string;
}
