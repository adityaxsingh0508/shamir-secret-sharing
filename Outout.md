=== TEST CASE 1 ===
n = 4, k = 3
Need 3 points to reconstruct polynomial of degree 2
Point 1: base 10, value "4" -> decimal 4
Point 2: base 2, value "111" -> decimal 7
Point 3: base 10, value "12" -> decimal 12

Using first 3 points for interpolation:
(1, 4)
(2, 7)
(3, 12)

The secret (constant term c) is: 3

🔐 TEST CASE 1 SECRET: 3

==================================================

=== TEST CASE 2 ===
n = 10, k = 7
Need 7 points to reconstruct polynomial of degree 6
Point 1: base 6, value "13444211440455345511" -> decimal 995085094601491
Point 2: base 15, value "aed7015a346d635" -> decimal 320923294898495900
Point 3: base 15, value "6aeeb69631c227c" -> decimal 196563650089608580
Point 4: base 16, value "e1b5e05623d881f" -> decimal 1016509518118225900
Point 5: base 8, value "316034514573652620673" -> decimal 3711974121218450000
Point 6: base 3, value "2122212201122002221120200210011020220200" -> decimal 10788619898233491000
Point 7: base 3, value "20120221122211000100210021102001201112121" -> decimal 26709394976508342000
Point 8: base 6, value "20220554335330240002224253" -> decimal 58725075613853310000
Point 9: base 12, value "45153788322a1255483" -> decimal 117852986202006520000
Point 10: base 7, value "1101613130313526312514143" -> decimal 220003896831595300000

Using first 7 points for interpolation:
(1, 995085094601491)
(2, 320923294898495900)
(3, 196563650089608580)
(4, 1016509518118225900)
(5, 3711974121218450000)
(6, 10788619898233491000)
(7, 26709394976508342000)

The secret (constant term c) is: -6290016743746490000

🔐 TEST CASE 2 SECRET: -6290016743746490000
