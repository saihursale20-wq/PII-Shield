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
