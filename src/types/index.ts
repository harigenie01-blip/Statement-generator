export interface Transaction {
  id: string;
  date: string;
  narration: string;
  refNo: string;
  valueDate: string;
  type: 'withdrawal' | 'deposit';
  amount: number;
  balance?: number;
}

export interface AccountInfo {
  custName: string;
  addressLines: string[];
  jointHolders: string;
  nomination: string;
  branchName: string;
  branchAddress: string[];
  branchCity: string;
  branchState: string;
  phone: string;
  odLimit: string;
  currency: string;
  email: string;
  custId: string;
  accountNo: string;
  accountLabel: string;
  openDate: string;
  accountStatus: string;
  ifsc: string;
  micr: string;
  branchCode: string;
  accountType: string;
  branchGstn: string;
}

export interface StatementMetadata {
  fromDate: string;
  toDate: string;
  openingBalance: number;
  generatedOn: string;
  generatedAt: string;
  generatedBy: string;
  reqBranchCode: string;
}
