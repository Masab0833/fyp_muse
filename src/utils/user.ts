// Small name helpers for the greeting. The greeting shows the first
// name only ("Hi Muhammad"), never the full name: the first word of
// the stored name, or the whole name when it has no spaces. A blank
// name falls back to "there", so the greeting reads "Hi there".
export function firstNameOf(fullName: string): string {
  const first = fullName.trim().split(/\s+/)[0];
  return first === undefined || first === '' ? 'there' : first;
}
