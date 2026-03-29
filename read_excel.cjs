const XLSX = require('xlsx');
try {
  const workbook = XLSX.readFile('/Users/adilsayed/Desktop/Lorry/AdminDashboard_RoleConfig.xlsx');
  const sheetName = workbook.SheetNames[0];
  const data = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName]);
  console.log(JSON.stringify(data, null, 2));
} catch (error) {
  console.error(error);
}
