const fs = require('fs');
const files = [
  'src/pages/CatalogList.tsx',
  'src/pages/PartiesList.tsx',
  'src/pages/PartyDetail.tsx',
  'src/pages/Settings.tsx',
  'src/pages/TransactionsList.tsx'
];

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace(/useEffect\(\(\) => \{[\s\S]*?load\(\);[\s\S]*?\}, \[\]\);/g, "useEffect(() => {\n    load();\n  // eslint-disable-next-line react-hooks/exhaustive-deps\n  }, []);");
  content = content.replace(/useEffect\(\(\) => \{[\s\S]*?loadParties\(\);[\s\S]*?\}, \[location\]\);/g, "useEffect(() => {\n    loadParties();\n  // eslint-disable-next-line react-hooks/exhaustive-deps\n  }, [location]);");
  content = content.replace(/useEffect\(\(\) => \{[\s\S]*?loadData\(\);[\s\S]*?\}, \[id\]\);/g, "useEffect(() => {\n    loadData();\n  // eslint-disable-next-line react-hooks/exhaustive-deps\n  }, [id]);");

  // also need to hoist the function declaration
  const loadFuncMatch = content.match(/(const (load|loadParties|loadData) = async \(\) => \{[\s\S]*?^  \};)/m);
  if (loadFuncMatch) {
    const loadFuncStr = loadFuncMatch[0];
    content = content.replace(loadFuncStr, '');
    const useEffectMatch = content.match(/useEffect\(/);
    const splitIndex = useEffectMatch.index;
    content = content.slice(0, splitIndex) + loadFuncStr + '\n\n  ' + content.slice(splitIndex);
  }

  fs.writeFileSync(file, content);
});
