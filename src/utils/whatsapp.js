import tournament from "../data/tournament";

export const generateWhatsAppLink = (data) => {
  const message = `
🏆 *FREE FIRE TOURNAMENT REGISTRATION*

Tournament:
Free Fire Championship 2026

━━━━━━━━━━━━━━

*TEAM INFORMATION*

Team Name:
${data.teamName}

Leader Name:
${data.leaderName}

Leader UID:
${data.leaderUID}

Phone Number:
${data.phone}

━━━━━━━━━━━━━━

*PLAYER 2*

Name:
${data.player2}

UID:
${data.player2UID}

━━━━━━━━━━━━━━

*PLAYER 3*

Name:
${data.player3}

UID:
${data.player3UID}

━━━━━━━━━━━━━━

*PLAYER 4*

Name:
${data.player4}

UID:
${data.player4UID}

━━━━━━━━━━━━━━

Substitute:
${data.substitute}

Substitute UID:
${data.substituteUID}

━━━━━━━━━━━━━━

I agree to follow all tournament rules.

Payment Screenshot:
(Will Attach)

Thank You.
`;

  return `https://wa.me/${tournament.whatsapp}?text=${encodeURIComponent(message)}`;
};