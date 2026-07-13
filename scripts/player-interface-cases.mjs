export const playerInterfaceCases = [
  { region: "jp", uid: "9000000000000004", role: "ranking", baseline: { eventId: "210", rank: 1 } },
  { region: "jp", uid: "9000000000000006", role: "ranking", baseline: { eventId: "210", rank: 2 } },
  { region: "jp", uid: "9000000000000007", role: "ranking", baseline: { eventId: "210", rank: 5 } },
  { region: "en", uid: "900000000000000001", role: "ranking", baseline: { eventId: "172", rank: 1 } },
  { region: "en", uid: "900000000000000002", role: "ranking", baseline: { eventId: "172", rank: 2 } },
  { region: "en", uid: "900000000000000003", role: "ranking", baseline: { eventId: "172", rank: 3 } },
  { region: "cn", uid: "9000000000000000011", role: "suite", baseline: { profileExpected: "not-found" } },
  { region: "cn", uid: "9000000000000000012", role: "suite", baseline: { profileExpected: "not-found" } },
  {
    region: "tw",
    uid: "9000000000000000008",
    role: "source-gap",
    source: "https://example.invalid/player-source",
    referenceProject: "Moesekai (Haruki Suite public data dependency)",
    baseline: { profileExpected: "not-found", suiteExpected: "not-found" }
  },
  {
    region: "tw",
    uid: "9000000000000000014",
    role: "source-gap",
    source: "https://example.invalid/player-source",
    referenceProject: "Moesekai (Haruki Suite public data dependency)",
    baseline: { profileExpected: "not-found", suiteExpected: "not-found" }
  },
  {
    region: "kr",
    uid: "9000000000000000010",
    role: "source-gap",
    source: "https://example.invalid/player-source",
    referenceProject: "Moesekai (Haruki Suite public data dependency)",
    baseline: { profileExpected: "not-found", suiteExpected: "not-found" }
  },
  {
    region: "kr",
    uid: "9000000000000000009",
    role: "source-gap",
    source: "https://example.invalid/player-source",
    referenceProject: "Moesekai (Haruki Suite public data dependency)",
    baseline: { profileExpected: "not-found", suiteExpected: "not-found" }
  }
];

export const rankingRegions = ["jp", "en", "tw", "kr"];
export const suiteCases = playerInterfaceCases.filter((item) => item.role === "suite");
