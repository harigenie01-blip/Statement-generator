import { Transaction } from '../types';

/* ================================================================
   FULL MARCH 2026 TRANSACTIONS (from official HDFC statement)
   Extracted from the original ReportLab PDF generator
================================================================ */
export const SAMPLE_TRANSACTIONS: Omit<Transaction, 'balance'>[] = [
  { id: 's01', date: '01/03/26', narration: 'UPI-VANATHI\nPVANATHIVANATHI@OKHDFCBANK-K\nVBL0001675-119362273082-UPI', refNo: '0000119362273082', valueDate: '01/03/26', type: 'withdrawal', amount: 500.00 },
  { id: 's02', date: '02/03/26', narration: 'UPI-SUSHMITHA RAJAN-9677570812-2@YBL-SB\nIN0061797-119394327712-UPI', refNo: '0000119394327712', valueDate: '02/03/26', type: 'withdrawal', amount: 200.00 },
  { id: 's03', date: '02/03/26', narration: 'UPI-GOWTHAM P-IGOWTHAMGENIE@OKAXIS-UTIB0\n005848-642722744157-UPI', refNo: '0000642722744157', valueDate: '02/03/26', type: 'deposit', amount: 4978.00 },
  { id: 's04', date: '02/03/26', narration: 'IB BILLPAY DR-HDFC9R-652925XXXXXX1208', refNo: '1772459315701147', valueDate: '02/03/26', type: 'withdrawal', amount: 3830.00 },
  { id: 's05', date: '02/03/26', narration: 'IB BILLPAY DR-HDFC9R-652925XXXXXX1208', refNo: '1772461676464972', valueDate: '02/03/26', type: 'withdrawal', amount: 10000.00 },
  { id: 's06', date: '02/03/26', narration: 'IB BILLPAY DR-HDFC9R-652925XXXXXX1208', refNo: '1772461752844716', valueDate: '02/03/26', type: 'withdrawal', amount: 3960.32 },
  { id: 's07', date: '02/03/26', narration: 'UPI-R YOGA PRASAD\nYOGAPRASAD01@OKHDFCBAN\nK-HDFC0004133-119413008682-UPI', refNo: '0000119413008682', valueDate: '02/03/26', type: 'deposit', amount: 40000.00 },
  { id: 's08', date: '03/03/26', narration: 'UPI-MR P DILIP\n8825585359@IBL-IDIB000P25\n8-119428121679-UPI', refNo: '0000119428121679', valueDate: '03/03/26', type: 'withdrawal', amount: 25000.00 },
  { id: 's09', date: '03/03/26', narration: 'UPI-GOWTHAM P\n9363668345@PTAXIS-UTIB0005\n848-119428220714-UPI', refNo: '0000119428220714', valueDate: '03/03/26', type: 'withdrawal', amount: 15000.00 },
  { id: 's10', date: '03/03/26', narration: 'UPI-GOWTHAM P\nP-IGOWTHAMGENIE@OKAXIS-UTIB0\n005848-606235956512-UPI', refNo: '0000606235956512', valueDate: '03/03/26', type: 'deposit', amount: 798.00 },
  { id: 's11', date: '04/03/26', narration: 'UPI-YUVARAJ A\nYUVARAJYUVARAJ8243-1@OKAXI\nS-FDRL0001347-119478157465-UPI', refNo: '0000119478157465', valueDate: '04/03/26', type: 'withdrawal', amount: 65.00 },
  { id: 's12', date: '04/03/26', narration: 'UPI-HARISHMA RS\nHARISHMA2205@OKHDFCBANK\n-PUNB0154220-119479434718-UPI', refNo: '0000119479434718', valueDate: '04/03/26', type: 'withdrawal', amount: 200.00 },
  { id: 's13', date: '04/03/26', narration: 'UPI-RAJENDRAN S\nCHANDRANCHANDRU09-1@OKIC\nICI-PUNB0154220-606325806212-UPI', refNo: '0000606325806212', valueDate: '04/03/26', type: 'deposit', amount: 200.00 },
  { id: 's14', date: '04/03/26', narration: 'UPI-SUSHMITHA RAJAN-9677570812-2@YBL-SB\nIN0061797-119482961496-UPI', refNo: '0000119482961496', valueDate: '04/03/26', type: 'withdrawal', amount: 500.00 },
  { id: 's15', date: '04/03/26', narration: 'UPI-KANNAN P\nPRAVINMADDY96-3@OKICICI-FDR\nL0001790-606306523673-UPI', refNo: '0000606306523673', valueDate: '04/03/26', type: 'deposit', amount: 28000.00 },
  { id: 's16', date: '04/03/26', narration: 'UPI-PRAKASH M\n7708561894@YBL-BARB0SARAVA\n-333219016933-PAYMENT FROM PHONE', refNo: '0000333219016933', valueDate: '04/03/26', type: 'withdrawal', amount: 65.00 },
  { id: 's17', date: '05/03/26', narration: 'NWD-541919XXXXXX9142-05700250-COIMBATORE', refNo: '0000606410820855', valueDate: '05/03/26', type: 'withdrawal', amount: 10000.00 },
  { id: 's18', date: '05/03/26', narration: 'NWD-541919XXXXXX9142-05700250-COIMBATORE', refNo: '0000606410830813', valueDate: '05/03/26', type: 'withdrawal', amount: 10000.00 },
  { id: 's19', date: '05/03/26', narration: 'NWD-541919XXXXXX9142-05700250-COIMBATORE', refNo: '0000606410839977', valueDate: '05/03/26', type: 'withdrawal', amount: 8000.00 },
  { id: 's20', date: '05/03/26', narration: 'ACH D- AXIS BANK-69A7EE9D8EE6344B935C427', refNo: '0000003149219882', valueDate: '05/03/26', type: 'withdrawal', amount: 25127.00 },
  { id: 's21', date: '05/03/26', narration: 'IB BILLPAY DR-HDFC9R-652925XXXXXX1208', refNo: '1772712784531518', valueDate: '05/03/26', type: 'withdrawal', amount: 14.00 },
  { id: 's22', date: '06/03/26', narration: 'UPI-MRS INDHUJA MANIKAND\nSAIINDHUMANI30-\n1@OKHDFCBANK-IDIB000S269-606558107836-UPI', refNo: '0000606558107836', valueDate: '06/03/26', type: 'withdrawal', amount: 44000.00 },
  { id: 's23', date: '06/03/26', narration: 'UPI-GOOGLE INDIA DIGITAL\nGOOG-PAYMENTS@A\nXISBANK-UTIB0000553-276699800656-UPI', refNo: '0000276699800656', valueDate: '06/03/26', type: 'deposit', amount: 1.00 },
  { id: 's24', date: '06/03/26', narration: 'UPI-GOWTHAM P\n9363668345@PTAXIS-UTIB0005\n848-606564494259-SENT USING PAYTM U', refNo: '0000606564494259', valueDate: '06/03/26', type: 'withdrawal', amount: 18000.00 },
  { id: 's25', date: '06/03/26', narration: 'UPI-RAMESH KUMAR\n7708387014@KOTAK-KKBK00\n00492-606523256291-MB UPI', refNo: '0000606523256291', valueDate: '06/03/26', type: 'deposit', amount: 15000.00 },
  { id: 's26', date: '07/03/26', narration: 'EMI 164317022 CHQ S1643170220071 0326164\n317022', refNo: '000000000000000', valueDate: '07/03/26', type: 'withdrawal', amount: 28054.00 },
  { id: 's27', date: '07/03/26', narration: 'EMI 462832712 CHQ S4628327120221 0326462\n832712', refNo: '000000000000000', valueDate: '07/03/26', type: 'withdrawal', amount: 4177.00 },
  { id: 's28', date: '07/03/26', narration: 'UPI-KANNAN P\nPRAVINMADDY96-3@OKICICI-FDR\nL0001790-119636279275-UPI', refNo: '0000119636279275', valueDate: '07/03/26', type: 'withdrawal', amount: 100.00 },
  { id: 's29', date: '07/03/26', narration: 'UPI-PRAKASH MATHIALAGAN\nPRAKASHVEL422-7\n@OKSBI-SBIN0009314-119649366258-UPI', refNo: '0000119649366258', valueDate: '07/03/26', type: 'withdrawal', amount: 101.00 },
  { id: 's30', date: '07/03/26', narration: 'UPI-PRAKASH MATHIALAGAN\nPRAKASHVEL422-7\n@OKSBI-SBIN0009314-606662870828-UPI', refNo: '0000606662870828', valueDate: '07/03/26', type: 'deposit', amount: 20.00 },
  { id: 's31', date: '07/03/26', narration: 'UPI-PRAKASH MATHIALAGAN\nPRAKASHVEL422-7\n@OKSBI-SBIN0009314-119649437287-UPI', refNo: '0000119649437287', valueDate: '07/03/26', type: 'withdrawal', amount: 20.00 },
  { id: 's32', date: '07/03/26', narration: 'UPI-VENKATESH S\nVENKATECE810-1@OKAXIS-UT\nIB0003867-606674527058-UPI', refNo: '0000606674527058', valueDate: '07/03/26', type: 'deposit', amount: 25000.00 },
  { id: 's33', date: '07/03/26', narration: 'UPI-RAJENDRAN S\nCHANDRANCHANDRU09-1@OKIC\nICI-PUNB0154220-119663679102-UPI', refNo: '0000119663679102', valueDate: '07/03/26', type: 'withdrawal', amount: 200.00 },
  { id: 's34', date: '07/03/26', narration: 'UPI-DHANASEKAR K\nDK3995113@OKHDFCBANK-S\nBIN0011940-119664648467-UPI', refNo: '0000119664648467', valueDate: '07/03/26', type: 'withdrawal', amount: 20.00 },
  { id: 's35', date: '08/03/26', narration: 'UPI-GOWTHAM P\n9363668345@PTAXIS-UTIB0005\n848-119713414643-UPI', refNo: '0000119713414643', valueDate: '08/03/26', type: 'withdrawal', amount: 14000.00 },
  { id: 's36', date: '08/03/26', narration: 'UPI-MRS GNANA JEYA JOTHI\nGNANAJOTHI057-1\n@OKHDFCBANK-IDIB000C114-119722127301-UPI', refNo: '0000119722127301', valueDate: '08/03/26', type: 'deposit', amount: 30000.00 },
  { id: 's37', date: '08/03/26', narration: 'UPI-GOWTHAM P\n9363668345@PTAXIS-UTIB0005\n848-119722317812-UPI', refNo: '0000119722317812', valueDate: '08/03/26', type: 'withdrawal', amount: 30000.00 },
  { id: 's38', date: '09/03/26', narration: 'UPI-VENKATESH S\nVENKATECE810-1@OKAXIS-UT\nIB0003867-606809951383-UPI', refNo: '0000606809951383', valueDate: '09/03/26', type: 'deposit', amount: 25000.00 },
  { id: 's39', date: '09/03/26', narration: 'UPI-GOWTHAM P\n9363668345@PTAXIS-UTIB0005\n848-119772456393-UPI', refNo: '0000119772456393', valueDate: '09/03/26', type: 'withdrawal', amount: 25000.00 },
  { id: 's40', date: '10/03/26', narration: 'ACH D- RACPC COIMBATORE-NODNHTSYM2603100', refNo: '0000003209733575', valueDate: '10/03/26', type: 'withdrawal', amount: 11650.00 },
  { id: 's41', date: '11/03/26', narration: 'UPI-SUSHMITHA RAJAN-9677570812-2@YBL-SB\nIN0061797-119836622491-UPI', refNo: '0000119836622491', valueDate: '11/03/26', type: 'withdrawal', amount: 500.00 },
  { id: 's42', date: '11/03/26', narration: 'UPI-M MANIVEL\nPAYTMQR5CY51S@PTYS-YESB0PT\nMUPI-119872656549-UPI', refNo: '0000119872656549', valueDate: '11/03/26', type: 'withdrawal', amount: 20.00 },
  { id: 's43', date: '12/03/26', narration: 'UPI-KRISHNAMOORTHY A\nAMUTHAMOORTHY14@OK\nHDFCBANK-SBIN0021453-119887223404-UPI', refNo: '0000119887223404', valueDate: '12/03/26', type: 'withdrawal', amount: 100.00 },
  { id: 's44', date: '12/03/26', narration: 'UPI-JEHAN WILLS C J\nJEHANWILLS39@OKAXIS-\nCNRB0000033-119912549591-UPI', refNo: '0000119912549591', valueDate: '12/03/26', type: 'withdrawal', amount: 270.00 },
  { id: 's45', date: '12/03/26', narration: 'UPI-SELVI SARAVANAN\nS3525520@OKICICI-UBI\nN0536024-119923811902-UPI', refNo: '0000119923811902', valueDate: '12/03/26', type: 'withdrawal', amount: 50.00 },
  { id: 's46', date: '15/03/26', narration: 'UPI-GOWTHAM\nIGOWTHAMPS@OKAXIS-HDFC000426\n4-607471741643-UPI', refNo: '0000607471741643', valueDate: '15/03/26', type: 'deposit', amount: 480.00 },
  { id: 's47', date: '15/03/26', narration: 'UPI-SIVADASAN J\nSIVADASANJSIVAN@OKSBI-S\nBIN0006640-120068548353-UPI', refNo: '0000120068548353', valueDate: '15/03/26', type: 'withdrawal', amount: 480.00 },
  { id: 's48', date: '15/03/26', narration: 'UPI-SELVAKUMAR D\nSELVAKUMARDEV001@OKHDFC\nBANK-HDFC0004264-120074431500-UPI', refNo: '0000120074431500', valueDate: '15/03/26', type: 'deposit', amount: 487.00 },
  { id: 's49', date: '15/03/26', narration: 'UPI-SUSHMITHA RAJAN-9677570812-2@YBL-SB\nIN0061797-377470622474-PAYMENT FROM PHONE', refNo: '0000377470622474', valueDate: '15/03/26', type: 'deposit', amount: 7500.00 },
  { id: 's50', date: '15/03/26', narration: 'UPI-GANESAN S\nGANESANPERFECT@OKICICI-ICI\nC0000342-120082884544-UPI', refNo: '0000120082884544', valueDate: '15/03/26', type: 'withdrawal', amount: 7500.00 },
  { id: 's51', date: '16/03/26', narration: 'UPI-JEHAN WILLS C J\nJEHANWILLS39@OKAXIS-\nCNRB0000033-120121550271-UPI', refNo: '0000120121550271', valueDate: '16/03/26', type: 'withdrawal', amount: 340.00 },
  { id: 's52', date: '18/03/26', narration: 'UPI-ARAVINDHAN L\nARAVINDBTL20@OKHDFCBAN\nK-SBIN0011067-841560229331-PAYMENT FROM PHONE', refNo: '0000841560229331', valueDate: '18/03/26', type: 'withdrawal', amount: 80.00 },
  { id: 's53', date: '18/03/26', narration: 'UPI-ABDUL MASUD THAMEEM\nGPAY-112565000\n15@OKBIZAXIS-UTIB0000553-120215183486-UPI', refNo: '0000120215183486', valueDate: '18/03/26', type: 'withdrawal', amount: 40.00 },
  { id: 's54', date: '19/03/26', narration: 'UPI-SRIDHAR MANIKANDAN\n9943835522@AXL-S\nBIN0002213-322407461806-PAYMENT FROM PHONE', refNo: '0000322407461806', valueDate: '19/03/26', type: 'deposit', amount: 1.00 },
  { id: 's55', date: '20/03/26', narration: 'NEFT CR-SBIN0002213-DHANAM-HARI KRISHNA\nR K-SBIN326079326194', refNo: 'SBIN326079326194', valueDate: '20/03/26', type: 'deposit', amount: 200000.00 },
  { id: 's56', date: '20/03/26', narration: 'IMPS-607937575522-STACKLY-ICIC-XXXXXXXX0\n658-IMPS TRANSACTION', refNo: '0000607937575522', valueDate: '20/03/26', type: 'withdrawal', amount: 170000.00 },
  { id: 's57', date: '20/03/26', narration: 'UPI-GOWTHAM\nIGOWTHAMPS@OKICICI-ICIC00010\n61-607962072737-UPI', refNo: '0000607962072737', valueDate: '20/03/26', type: 'deposit', amount: 47000.00 },
  { id: 's58', date: '20/03/26', narration: 'IB BILLPAY DR-HDFC9R-652925XXXXXX1208', refNo: '1774025661108128', valueDate: '20/03/26', type: 'withdrawal', amount: 58774.00 },
  { id: 's59', date: '20/03/26', narration: 'IB BILLPAY DR-HDFC9R-652925XXXXXX1208', refNo: '1774025698440771', valueDate: '20/03/26', type: 'withdrawal', amount: 17810.52 },
  { id: 's60', date: '20/03/26', narration: 'IB BILLPAY DR-HDFC94-518159XXXXXX9188', refNo: '1774025724564214', valueDate: '20/03/26', type: 'withdrawal', amount: 162.00 },
  { id: 's61', date: '22/03/26', narration: 'UPI-GOWTHAM\nIGOWTHAMPS@OKICICI-ICIC00010\n61-644756691129-UPI', refNo: '0000644756691129', valueDate: '22/03/26', type: 'deposit', amount: 70000.00 },
  { id: 's62', date: '22/03/26', narration: 'UPI-G MANIKANDAN\nSGMANIKANDAN80@OKSBI-S\nBIN0002267-120415636040-UPI', refNo: '0000120415636040', valueDate: '22/03/26', type: 'withdrawal', amount: 40000.00 },
  { id: 's63', date: '22/03/26', narration: 'UPI-M S KAMARAJ PANDIAN\nPAYTMQR70M59V@PT\nYS-YESB0PTMUPI-120433075650-UPI', refNo: '0000120433075650', valueDate: '22/03/26', type: 'withdrawal', amount: 15.00 },
  { id: 's64', date: '23/03/26', narration: 'UPI-SUSHMITHA RAJAN-9677570812-2@YBL-SB\nIN0061797-120445766122-UPI', refNo: '0000120445766122', valueDate: '23/03/26', type: 'withdrawal', amount: 200.00 },
  { id: 's65', date: '23/03/26', narration: 'UPI-GOWTHAM\nIGOWTHAMPS@OKICICI-ICIC00010\n61-608226563439-UPI', refNo: '0000608226563439', valueDate: '23/03/26', type: 'deposit', amount: 20000.00 },
  { id: 's66', date: '23/03/26', narration: 'UPI-GMANIKANDAN\nSGMANIKANDAN80-1@OKHDFCB\nANK-UBIN0576964-120469237767-UPI', refNo: '0000120469237767', valueDate: '23/03/26', type: 'withdrawal', amount: 40000.00 },
  { id: 's67', date: '23/03/26', narration: 'UPI-MRS INDHUJA MANIKAND\nSAIINDHUMANI30-\n1@OKHDFCBANK-IDIB000S269-120469439862-UPI', refNo: '0000120469439862', valueDate: '23/03/26', type: 'withdrawal', amount: 10000.00 },
  { id: 's68', date: '25/03/26', narration: 'UPI-VENKATALAKSHMI M\nV-MARUVENNILA123-2@\nOKHDFCBANK-HDFC0001875-120545654281-UPI', refNo: '0000120545654281', valueDate: '25/03/26', type: 'deposit', amount: 3000.00 },
  { id: 's69', date: '25/03/26', narration: 'UPI-KANNAN P\nPRAVINMADDY96-3@OKICICI-FDR\nL0001790-120545683262-UPI', refNo: '0000120545683262', valueDate: '25/03/26', type: 'withdrawal', amount: 3000.00 },
  { id: 's70', date: '25/03/26', narration: 'UPI-KANNAN P\nPRAVINMADDY96-3@OKICICI-FDR\nL0001790-120575165333-UPI', refNo: '0000120575165333', valueDate: '25/03/26', type: 'withdrawal', amount: 50.00 },
  { id: 's71', date: '27/03/26', narration: 'UPI-KANNAN P\nPRAVINMADDY96-3@OKICICI-FDR\nL0001790-645219624460-UPI', refNo: '0000645219624460', valueDate: '27/03/26', type: 'deposit', amount: 300.00 },
  { id: 's72', date: '27/03/26', narration: 'UPI-KANNAN P\nPRAVINMADDY96-3@OKICICI-FDR\nL0001790-645284821167-UPI', refNo: '0000645284821167', valueDate: '27/03/26', type: 'deposit', amount: 2700.00 },
  { id: 's73', date: '27/03/26', narration: 'UPI-VENKATALAKSHMI M\nV-7395974799@PTHDF\nC-SBIN0013242-120655410242-UPI', refNo: '0000120655410242', valueDate: '27/03/26', type: 'withdrawal', amount: 3000.00 },
  { id: 's74', date: '28/03/26', narration: 'IB BILLPAY DR-HDFC9R-652925XXXXXX1208', refNo: '1774670135782735', valueDate: '28/03/26', type: 'withdrawal', amount: 16.86 },
  { id: 's75', date: '29/03/26', narration: 'UPI-SEENU R\nBHARASTPE.9D0Z0H7I3T368992@FB\nPE-FDRL0001382-120765768777-PAY TO BHARATPE ME', refNo: '0000120765768777', valueDate: '29/03/26', type: 'withdrawal', amount: 15.00 },
  { id: 's76', date: '30/03/26', narration: 'UPI-KANNAN P\nPRAVINMADDY96-3@OKICICI-FDR\nL0001790-608998395027-UPI', refNo: '0000608998395027', valueDate: '30/03/26', type: 'deposit', amount: 600.00 },
  { id: 's78', date: '30/03/26', narration: 'UPI-KANNAN P\nPRAVINMADDY96-3@OKICICI-FDR\nL0001790-645566404829-UPI', refNo: '0000645566404829', valueDate: '30/03/26', type: 'withdrawal', amount: 10000.00 },
  { id: 's79', date: '30/03/26', narration: 'UPI-MRS INDHUJA MANIKAND\nSAIINDHUMANI30-\n1@OKHDFCBANK-IDIB000S269-120790315005-UPI', refNo: '0000120790315005', valueDate: '30/03/26', type: 'withdrawal', amount: 10000.00 },
  { id: 's80', date: '30/03/26', narration: 'UPI-MAGALINGAM M\nMAGAKAVI90-2@OKICICI-KV\nBL0001297-120798515100-UPI', refNo: '0000120798515100', valueDate: '30/03/26', type: 'withdrawal', amount: 60.00 },
  { id: 's81', date: '31/03/26', narration: 'UPI-DHIYANESH V\nTHEDAARKANGELL-2@OKAXIS\nUTIB0002987-609060556027-UPI', refNo: '0000609060556027', valueDate: '31/03/26', type: 'deposit', amount: 50000.00 },
  { id: 's82', date: '31/03/26', narration: 'UPI-MRS INDHUJA MANIKAND\nSAIINDHUMANI30-\n1@OKHDFCBANK-IDIB000S269-120852261186-UPI', refNo: '0000120852261186', valueDate: '31/03/26', type: 'withdrawal', amount: 10000.00 },
  { id: 's83', date: '01/04/26', narration: 'INTEREST PAID TILL 31-MAR-2026', refNo: '000000000000000', valueDate: '31/03/26', type: 'deposit', amount: 137.00 },
];

/* ================================================================
   RANDOM TRANSACTION GENERATOR (realistic HDFC-style)
================================================================ */
const PAYEES = [
  { name: 'KANNAN', tag: 'P-PRAVINDMADDY96-3@OKICICI-FDR\nL0001790' },
  { name: 'VENKATALAKSHMI M', tag: 'V-MARUVENNILA123-2@OKHDFCBANK\nHDFC0001875' },
  { name: 'GOWTHAM', tag: 'P-IGOWTHAMGENIE@OKAXIS\nUTIB0005848' },
  { name: 'SUSHMITHA RAJAN', tag: '9677570812-2@YBL-SB\nIN0061797' },
  { name: 'MRS INDHUJA MANIKAND', tag: 'SAINDHUMANI30-1@OKHDFCBANK\nIDIB0005269' },
  { name: 'GMANIKANDAN', tag: 'SGMANIKANDAN80-1@OKHDFCB\nANK-UBIN0576964' },
  { name: 'RAMESH KUMAR', tag: '7083870148KOTAK-KKBK00\n00492' },
  { name: 'PRAKASH MATHIALAGAN', tag: 'PRAKASHVEL422-7@OKSBI\nSBIN0009314' },
  { name: 'VENKATESH S', tag: 'VENKATECE810-1@OKAXIS-UT\nIB0003867' },
  { name: 'RAJENDRAN S', tag: 'CHANDRANCHANDRU09-1@OKIC\nICI-PUNB0154204' },
  { name: 'DHANASEKAR K', tag: 'DK3995113@OKHDFCBANK\nSBIN0011940' },
  { name: 'M S KAMARAJ', tag: 'PANDIAN30M59V@PTYS\nYESB0PTMUPI' },
  { name: 'BALAJI KRISHNAN', tag: 'BALAJIK001@OKHDFCBANK\nHDFC0003923' },
  { name: 'SRINIVASAN M', tag: 'SRINIVASAN-123@OKICICI\nICIC0001243' },
  { name: 'ANAND KUMAR', tag: 'ANANDKUMAR999@OKSBI\nSBIN0012499' },
  { name: 'KARTHIK RAJ', tag: 'KRAJ097@OKAXIS\nUTIB0004910' },
  { name: 'SURESH GOPINATH', tag: 'SURESHG-8@YBL\nYESB0000456' },
  { name: 'DIVYA BHARATHI', tag: 'DIVYAB-45@OKHDFCBANK\nHDFC0002341' },
  { name: 'NITHYA S', tag: 'NITHYAS123@OKICICI\nICIC0002344' },
  { name: 'RAHUL SHARMA', tag: 'RAHULS-11@OKSBI\nSBIN0004411' },
  { name: 'VIGNESH V', tag: 'VIGNESHV12-4@OKAXIS\nUTIB0004533' },
  { name: 'PREETHI M', tag: 'PREETHIM-3@YBL\nYESB0001243' },
  { name: 'ARUN PRASAD', tag: 'ARUNP-1@OKICICI\nICIC0006782' },
  { name: 'MAHESH WARAN', tag: 'MAHESHW22@OKHDFCBANK\nHDFC0003322' },
  { name: 'SWATHI R', tag: 'SWATHIR-9@OKSBI\nSBIN0009823' },
  { name: 'VIJAY KUMAR', tag: 'VIJAYKUMAR-7@OKAXIS\nUTIB0001239' },
  { name: 'MANOJ K', tag: 'MANOJK-5@YBL\nYESB0009988' },
  { name: 'ASHOK NATARAJAN', tag: 'ASHOKNAT-2@OKHDFCBANK\nHDFC0005432' },
  { name: 'LAVANYA T', tag: 'LAVANYAT8@OKICICI\nICIC0009432' },
  { name: 'MOHAMMED IRFAN', tag: 'IRFANM-77@OKSBI\nSBIN0007889' },
  { name: 'MEENA SUNDARAM', tag: 'MEENAS-9@OKAXIS\nUTIB0001344' },
  { name: 'PRABHU DEV', tag: 'PRABHUD-1@YBL\nYESB0002231' },
  { name: 'SARANYA G', tag: 'SARANYAG8@OKHDFCBANK\nHDFC0001122' },
  { name: 'JAYAPRAKASH N', tag: 'JAYAP-11@OKICICI\nICIC0005544' },
  { name: 'VIDHYA RAMAN', tag: 'VIDHYAR-2@OKSBI\nSBIN0003310' },
  { name: 'SATHISH BABU', tag: 'SATHISHB-4@OKAXIS\nUTIB0002219' },
  { name: 'HEMA LATHA', tag: 'HEMAL-5@YBL\nYESB0008812' },
  { name: 'POOMPUHAR SHIPPING C', tag: 'SBIEPAY.1003296@SBI-SBIN0016209' },
  { name: 'ANBU', tag: 'STORE-GPAY-11231742885@OKBIZAXI\nS-UTIB0000553' },
  { name: 'IXIGO', tag: 'IXIGO714073.RZP-SZ0FZZBSG4C148\n@RXAIRTEL-AIRP0000011' },
  { name: 'SRINIVASAN', tag: 'D-NIVAS.MSV@OKHDFCBANK-HD\nFC0003724' },
  { name: 'SUSHMITHA RAJAN', tag: '9677570812-2@YBL-SB\nIN0061797' },
  { name: 'BESU', tag: 'VARGHESE-BESUBABA1-1@OKSBI-SBI\nN0008671' },
  { name: 'KRISHNATHEERAM', tag: '8113932211@OKBIZAXIS-\nUTIB0000553' },
  { name: 'GOOGLE INDIA', tag: 'DIGITAL-GPAY-TOLL@OKPAY\nAXIS-UTIB0000553' },
  { name: 'CHANDRASEKARAN', tag: 'K-SANJITKARTHIKEYA-2@\nOKHDFCBANK-IOBA0000150' },
  { name: 'RAWTHARKANI', tag: 'H-Q174158209@YBL-YESB0YB\nLUPI' },
  { name: 'SUNIL SAMUEL', tag: 'ANBUROS-SUNILSML6-1@OKS\nBI-KKBK0000490' },
  { name: 'P B SHALINI', tag: 'GPAY-11255424003@OKBIZAX\nIS-UTIB0000553' },
  { name: 'HARISHMA R', tag: 'S-HARISHMA2205@OKHDFCBANK\n-PUNB0154220' },
  { name: 'JEYA SUPER', tag: 'MARKET-M23RYNKG7AIX7@YBL-\nYESB0YBLUPI' },
  { name: 'ARUNJUNANN', tag: '8667259810-2@AXL-IPOS0000\n001' },
  { name: 'CROWN COLOUR HAIR', tag: 'CA-PAYTM.S1LSOL5@P\nTY-YESB0MCHUPI' },
  { name: 'TASMAC SHOP NO 1535', tag: 'PAYTM.D81845755@\nPTA-UTIB0000022' },
  { name: 'MOHINI', tag: 'AKSHAYKUMARTOYS@OKAXIS-UCB\n03277' },
  { name: 'VENKATESA PERUMAL', tag: 'G-VENKAT171993-1@O\nKAXIS-UTIB0000352' },
  { name: 'SHAKAR MEDICALS AND', tag: 'PINELABS.102918\n75@HDFCBANK-HDFC0MERUPI' },
  { name: 'SASTIK', tag: 'PHARMACY-PAYTM.S1KK4Y7@PTY-YE\nSB0MCHUPI' },
  { name: 'GANESAN', tag: 'S-GANESANPERFECT@OKICICI-ICI\nC0000342' },
  { name: 'NAZAR G', tag: '6374662289@AXL-HDFC0002231-1' },
  { name: 'VISHNUKUMAR R', tag: 'J-RJVISHNUKUMARRJ-2@OK\nICICI-ICIC0000587' },
  { name: 'JAYAKUMAR', tag: 'DHARMARAJ-JAYAKUMARD98-2@\nOKSBI-SBIN0064962' },
  { name: 'SAMBATHKUMAR', tag: 'CHANDR-SAMBATHSMART27-\n2@OKAXIS-SBIN0071055' },
  { name: 'RAJENDRAN', tag: 'S-CHANDRANCHANDRU09-1@OKIC\nICI-PUNB0154220' },
  { name: 'MRS INDHUJA', tag: 'MANIKAND-SAIINDHUMANI30-\n1@OKAXIS-IDIB000S269' },
  { name: 'AMUTHA GAYATHRI', tag: 'MOTO-ANANDARAMSIVAKU\nMAR-3@OKHDFCBANK-HDFC0002408' },
  { name: 'FINRELIABLE DIGITECH', tag: 'FINRELIABLEDIGI\n128497.RZP@RXAIRTEL-AIRP0000011' },
  { name: 'MR TAMILSELVAN', tag: 'T-TAMIL.ST90-1@OKHDFC\nBANK-IDIB000K169' },
  { name: 'PANDIYAMMAL', tag: 'RAMU-9042537746@PTYES-IC\nIC0001547' },
  { name: 'VANATHI', tag: 'PVANATHIVANATHI@OKHDFCBAN\nK-KVBL0001675' },
  { name: 'R YOGA PRASAD', tag: 'YOGAPRASAD01@OKHDFCBAN\nK-HDFC0004133' },
  { name: 'MR P DILIP', tag: '8825585359@IBL-IDIB000P25\n8' },
  { name: 'YUVARAJ A', tag: 'YUVARAJYUVARAJ8243-1@OKAXI\nS-FDRL0001347' },
  { name: 'PRAKASH M', tag: '7708561894@YBL-BARB0SARAVA' },
  { name: 'SEENU R', tag: 'BHARATPE.9D0Z0H7I3T368992@FB\nPE-FDRL0001382' }
];
const IBCARDS = ['652925XXXXXX1208', '451810XXXXXX3456', '512345XXXXXX2345'];

const ri = (a: number, b: number) => Math.floor(Math.random() * (b - a + 1)) + a;
const rr = (n = 16) => Array.from({ length: n }, () => ri(0, 9)).join('');

export function generateRandomTransactions(month: number, year: number, count = 15): Omit<Transaction, 'balance'>[] {
  const now = new Date();
  const currMonth = now.getMonth() + 1;
  const currYear = now.getFullYear();

  if (year > currYear || (year === currYear && month > currMonth)) {
    return [];
  }

  let daysAvailable = new Date(year, month, 0).getDate();
  if (year === currYear && month === currMonth) {
    daysAvailable = Math.min(daysAvailable, now.getDate());
  }

  const usedDays = new Set<number>();
  const days: number[] = [];
  let attempts = 0;
  
  // Throttle requested count if there aren't enough physical days yet
  const actualCount = Math.min(count, Math.max(1, daysAvailable));

  while (days.length < actualCount && attempts < 300) {
    const d = ri(1, daysAvailable);
    if (!usedDays.has(d)) { usedDays.add(d); days.push(d); }
    attempts++;
  }
  days.sort((a, b) => a - b);
  return days.map((day, i) => {
    const dd = String(day).padStart(2, '0');
    const mm = String(month).padStart(2, '0');
    const yy = String(year).slice(-2);
    const dateStr = `${dd}/${mm}/${yy}`;
    const roll = Math.random();
    const p = PAYEES[ri(0, PAYEES.length - 1)];
    if (roll < 0.15) {
      // IB BILLPAY
      return { id: `r${month}${year}${i}`, date: dateStr, narration: `IB BILLPAY DR-HDFC9R-${IBCARDS[ri(0, 2)]}`, refNo: `177${rr(13)}`, valueDate: dateStr, type: 'withdrawal' as const, amount: ri(2000, 18000) };
    } else if (roll < 0.25) {
      // RTGS / ACH / EMI / TPT / NEFT / IMPS / NWD
      const r2 = Math.random();
      if (r2 < 0.1) return { id: `r${month}${year}${i}`, date: dateStr, narration: 'ACH D- RACPC COIMBATORE-NODNHTSYM' + rr(7), refNo: '00000034' + rr(8), valueDate: dateStr, type: 'withdrawal' as const, amount: ri(5000, 15000) };
      if (r2 < 0.2) return { id: `r${month}${year}${i}`, date: dateStr, narration: 'ACH D- AXIS BANK-69D0A30972B1560' + rr(8), refNo: '00000033' + rr(8), valueDate: dateStr, type: 'withdrawal' as const, amount: ri(5000, 25000) };
      if (r2 < 0.3) return { id: `r${month}${year}${i}`, date: dateStr, narration: 'EMI ' + rr(9) + ' CHQ S' + rr(12) + '\n' + rr(6), refNo: '000000000000000', valueDate: dateStr, type: 'withdrawal' as const, amount: ri(2000, 30000) };
      if (r2 < 0.4) return { id: `r${month}${year}${i}`, date: dateStr, narration: '50100723161316-TPT-DYANEESH\nPAYMENT-SUGA\nNTHAN MARUTHUPANDIYAN', refNo: '00000005' + rr(8), valueDate: dateStr, type: 'withdrawal' as const, amount: ri(50000, 215000) };
      if (r2 < 0.5) return { id: `r${month}${year}${i}`, date: dateStr, narration: 'RTGS CR-IDIB000G009-CHITHRA R-HARIKRISHN\nA RK-IDIBR5' + rr(11), refNo: 'IDIBR' + rr(11), valueDate: dateStr, type: 'deposit' as const, amount: ri(100000, 350000) };
      if (r2 < 0.6) return { id: `r${month}${year}${i}`, date: dateStr, narration: 'NWD-541919XXXXXX' + rr(4) + '-05700250-COIMBATORE', refNo: '00006064' + rr(8), valueDate: dateStr, type: 'withdrawal' as const, amount: ri(2, 10) * 500 };
      if (r2 < 0.7) return { id: `r${month}${year}${i}`, date: dateStr, narration: 'IMPS-' + rr(12) + '-STACKLY-ICIC-XXXXXXXX' + rr(4) + '\n' + rr(3) + '-IMPS TRANSACTION', refNo: '000060' + rr(10), valueDate: dateStr, type: 'withdrawal' as const, amount: ri(10000, 200000) };
      if (r2 < 0.8) return { id: `r${month}${year}${i}`, date: dateStr, narration: 'NEFT CR-SBIN000' + rr(4) + '-DHANAM-HARI KRISHNA\nR K-SBIN' + rr(12), refNo: 'SBIN' + rr(12), valueDate: dateStr, type: 'deposit' as const, amount: ri(50000, 300000) };
      return { id: `r${month}${year}${i}`, date: dateStr, narration: 'NEFT CR-SCBL0036001-Indigo\nTECHNOLOGY\nSERVICES INDIA-SCBLH08\n' + rr(9) + ' SALARY CR', refNo: 'SCBLH08' + rr(9), valueDate: dateStr, type: 'deposit' as const, amount: ri(40000, 120000) };
    } else if (roll < 0.40) {
      // UPI deposit
      return { id: `r${month}${year}${i}`, date: dateStr, narration: `UPI-${p.name}\n${p.tag}-${rr(6)}-UPI`, refNo: `0000${rr(12)}`, valueDate: dateStr, type: 'deposit' as const, amount: ri(1000, 30000) };
    } else {
      // UPI withdrawal
      const amt = roll < 0.6 ? ri(50, 2000) : ri(2000, 20000);
      return { id: `r${month}${year}${i}`, date: dateStr, narration: `UPI-${p.name}\n${p.tag}-${rr(6)}-UPI`, refNo: `0000${rr(12)}`, valueDate: dateStr, type: 'withdrawal' as const, amount: amt };
    }
  });
}

const IDFC_PAYEES = [
  { name: 'MR. ABHISHEK KUMAR', tag: 'UPI/MOB/400331331568/Rent' },
  { name: 'PHONEPE', tag: 'UPI/MOB/400331339693/Pay request' },
  { name: 'AMAZON PAY', tag: 'UPI/MOB/400932641975/Pay request' },
  { name: 'ZOMATO', tag: 'UPI/MOB/401433603251/Pay request' },
  { name: 'SWIGGY', tag: 'UPI/MOB/401433603385/Pay request' },
  { name: 'BIGBASKET', tag: 'UPI/MOB/401634006089/Pay request' },
  { name: 'RELIANCE FRESH', tag: 'UPI/MOB/401634117555/Pay request' },
  { name: 'AIRTEL BILL', tag: 'UPI/MOB/401634117985/Pay request' },
  { name: 'JIO PREPAID', tag: 'UPI/MOB/401634119411/Pay request' },
  { name: 'CASH WDL', tag: 'ATM-NFS/CASH WITHDRAWAL/OMR ROAD/SELF' }
];

export function generateIdfcTransactions(month: number, year: number, count = 15): Omit<Transaction, 'balance'>[] {
  const now = new Date();
  const currMonth = now.getMonth() + 1;
  const currYear = now.getFullYear();

  if (year > currYear || (year === currYear && month > currMonth)) {
    return [];
  }

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthName = months[month - 1];

  let daysAvailable = new Date(year, month, 0).getDate();
  if (year === currYear && month === currMonth) {
    daysAvailable = Math.min(daysAvailable, now.getDate());
  }

  const usedDays = new Set<number>();
  const days: number[] = [];
  const actualCount = Math.min(count, Math.max(1, daysAvailable));

  while (days.length < actualCount) {
    const d = ri(1, daysAvailable);
    if (!usedDays.has(d)) { usedDays.add(d); days.push(d); }
  }
  days.sort((a, b) => a - b);

  return days.map((day, i) => {
    const dd = String(day).padStart(2, '0');
    const dateStr = `${dd}-${monthName}-${year}`;
    const p = IDFC_PAYEES[ri(0, IDFC_PAYEES.length - 1)];
    const roll = Math.random();
    
    if (roll < 0.2) {
      return { id: `idfc_r${month}${year}${i}`, date: dateStr, valueDate: dateStr, narration: p.tag, refNo: '', type: 'deposit' as const, amount: ri(1000, 50000) };
    } else {
      return { id: `idfc_r${month}${year}${i}`, date: dateStr, valueDate: dateStr, narration: p.tag, refNo: '', type: 'withdrawal' as const, amount: ri(50, 5000) };
    }
  });
}
