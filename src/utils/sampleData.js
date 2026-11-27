export const SAMPLE_TEXT = `--- PII SHIELD DEMO SUPPORT TICKET & USER PROFILE ---
Customer Profile:
Name: Rahul Sharma
Email: rahul.demo@example.com
Phone: +91 9876543210
PAN: ABCDE1234F
Aadhaar: 1234 5678 9012
IP Address: 192.168.1.10
Credit Card: 4111111111111111

Support Ticket Incident #89201:
Rahul Sharma contacted customer support regarding a disputed billing charge.
The agent verified his email rahul.demo@example.com and initiated a callback on +91 9876543210.
The session was originated from IP 192.168.1.10 and authenticated using payment card 4111111111111111.
KYC records show PAN ABCDE1234F and Aadhaar 1234 5678 9012 have been confirmed.

Secondary Contact / Auditor:
Alternate Email: priya.nair@securitylab.in
Alternate Contact: 9823456780
Office Gateway IP: 10.0.0.1
Secondary Card: 4242-4242-4242-4242
`;

export const SAMPLE_CSV = `id,name,email,phone,pan,aadhaar,ip_address,card_number,notes
1,Rahul Sharma,rahul.demo@example.com,+91 9876543210,ABCDE1234F,1234 5678 9012,192.168.1.10,4111111111111111,Primary account holder
2,Priya Nair,priya.nair@securitylab.in,9823456780,FGHIJ5678K,9876 5432 1098,10.0.0.1,4242424242424242,Security auditor
3,Rahul Sharma,rahul.demo@example.com,+91 9876543210,ABCDE1234F,1234 5678 9012,192.168.1.10,4111111111111111,Duplicate session logs
`;

export const SAMPLE_HR_RESUME = `--- CANDIDATE KYC & ONBOARDING DOSSIER (SYNTHETIC) ---
Candidate: Ananya Deshmukh
Primary Email: ananya.deshmukh@techcorp.in
Backup Email: ananya.deshmukh@techcorp.in
Mobile: +91-9811223344 (Alt: 9811223344)

Government & Tax Identifiers:
PAN Card: BNZPM2501F
Aadhaar Number: 5432 1098 7654

Onboarding Portal Audit Log:
2026-11-27 09:14:22 IST | Login from IP 172.16.45.88 | Verified KYC PAN BNZPM2501F
2026-11-27 09:16:05 IST | Reimbursements Card Linked: 4111-1111-1111-1111
`;

export const SAMPLE_LUHN_EDGE = `--- LUHN & FALSE-POSITIVE REJECTION BENCHMARK ---
1. Valid Test Card (Passes Mod-10 Luhn): 4111111111111111
2. Invalid Card (Fails Luhn Checksum): 4111111111111112
3. Arbitrary 16-Digit Tracking ID (Fails Luhn): 1234567890123456
4. Invalid IPv4 Octets (>255 Rejected): 999.999.999.999
5. Valid IPv4 Address (0-255 Accepted): 192.168.1.50
6. Repeated Uniform Aadhaar (Rejected): 1111 1111 1111
7. Valid Aadhaar Format (Accepted): 2345 6789 0123
`;
