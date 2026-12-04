// All portfolio content lives here, so it can be edited without touching the layout.

export const profile = {
  name: 'Kritika Gahlot',
  role: 'NetSuite Developer',
  title: 'NetSuite Technical Consultant',
  company: 'AGSuite Technologies',
  location: 'Udaipur, India',
  email: 'gahlotkritika59@gmail.com',
  phone: '+91 9352139489',
  linkedin: 'https://www.linkedin.com/in/kritikagahlot980/',
  github: 'https://github.com/kritikagahlot5',
};

export const stats = [
  { value: 'Oct 2024', label: 'NetSuite developer since' },
  { value: '15+', label: 'client NetSuite accounts' },
  { value: '6', label: 'SuiteScript types in production' },
  { value: 'Rank 1', label: 'MCA gold medalist' },
];

export const skillGroups = [
  {
    name: 'SuiteScript 2.x',
    color: '#22d3ee',
    items: ['User Event', 'Client Script', 'Suitelet', 'Map/Reduce', 'Scheduled', 'RESTlet', 'Workflow Action', 'N/query', 'N/search', 'N/record', 'N/ui/serverWidget', 'N/file', 'N/render', 'N/https'],
  },
  {
    name: 'NetSuite platform',
    color: '#a3e635',
    items: ['SuiteQL', 'Saved searches', 'SuiteFlow', 'Advanced PDF/HTML', 'Custom records & fields', 'Forms & roles', 'CSV imports', 'BOM & assemblies', 'Bins & inventory', 'Pricing'],
  },
  {
    name: 'Integration & web',
    color: '#f59e0b',
    items: ['REST APIs', 'JSON', 'Payment files', 'WMS integration', 'OCR capture', 'SuiteCommerce Advanced', 'SDF', 'JavaScript ES6+', 'React', 'SQL', 'Git'],
  },
];

export const projects = [
  {
    title: 'Bin on-hand inventory report',
    cat: 'Suitelet',
    stack: ['Suitelet', 'Client Script', 'SuiteQL', 'N/file'],
    problem: 'Warehouse staff exported saved searches to Excel every day to see stock by bin.',
    built: 'A filterable Suitelet report (location, item, bin) with paging and one-click CSV export.',
    result: 'One screen replaced a daily spreadsheet routine',
  },
  {
    title: 'Last sale price & kit pricing engine',
    cat: 'Map/Reduce',
    stack: ['Map/Reduce', 'N/search', 'N/record'],
    problem: "Sales needed each customer's last sold price on items and kits, maintained by hand.",
    built: 'Map/Reduce jobs that read sales history and update prices in bulk within governance limits.',
    result: 'Thousands of price records kept current automatically',
  },
  {
    title: 'WMS item lookup & bin validation',
    cat: 'RESTlet',
    stack: ['RESTlet', 'Client Script', 'JSON'],
    problem: 'A warehouse app needed live item data, and invalid bins were reaching NetSuite.',
    built: 'A RESTlet returning item and bin data as JSON, plus client-side item/bin validation.',
    result: 'Inventory errors stopped at the source',
  },
  {
    title: 'BOM report & member item import',
    cat: 'Suitelet',
    stack: ['Suitelet', 'User Event', 'CSV'],
    problem: 'Production had no clear view of assembly components and added BOM members one by one.',
    built: 'A BOM report Suitelet and a CSV-driven tool to add member items to assemblies.',
    result: 'BOM setup moved from manual entry to upload',
  },
  {
    title: 'Multi-line returns & adjustments',
    cat: 'Suitelet',
    stack: ['Suitelet', 'Client Script', 'N/record'],
    problem: 'Each return meant creating inventory adjustments one record at a time.',
    built: 'A Suitelet form to enter many return lines and create all adjustments in one submit.',
    result: 'Returns processed in a single step',
  },
  {
    title: 'Vendor payment file generator',
    cat: 'Integration',
    stack: ['Suitelet', 'N/file', 'Bank format'],
    problem: 'Finance re-typed every vendor payment into the bank portal.',
    built: "A script that builds the bank's payment file format directly from bill payments.",
    result: 'Payments uploaded to the bank as one file',
  },
];

export const experience = [
  {
    when: 'Oct 2024 – Present',
    role: 'NetSuite Technical Consultant',
    org: 'AGSuite Technologies',
    place: 'Udaipur, India',
    points: [
      'Build SuiteScript 2.0/2.1 solutions (User Event, Client, Suitelet, Map/Reduce, Scheduled, RESTlet) across 15+ client NetSuite accounts, reducing manual process time by ~40%.',
      'Develop secure RESTlet integrations connecting NetSuite with CRM, WMS, banking and OCR document capture systems.',
      'Create custom Suitelet reports with CSV export for warehouse, inventory, BOM and sales teams.',
      'Own the full cycle: requirement discovery, design, sandbox testing, UAT and production deployment.',
      'Configure custom records, SuiteFlow workflows, saved searches and Advanced PDF/HTML templates.',
    ],
  },
];

export const education = [
  {
    degree: 'Master of Computer Applications',
    detail: 'Specialisation in Computational Analytics',
    school: 'Mohanlal Sukhadia University',
    meta: 'Gold Medalist · Batch Rank 1 · Class of 2024',
    badge: 'Gold medal',
  },
  {
    degree: 'Bachelor of Science',
    detail: 'Computer Science',
    school: 'Guru Nanak Girls PG College',
    meta: 'Score 79.8% · Class of 2021',
  },
];

export const codeSamples = [
  {
    id: 'mr',
    label: 'Map/Reduce',
    file: 'mr_last_sale_price.js',
    intro: "Finds each item's most recent sale with SuiteQL and writes it to a custom field, staying inside governance limits.",
    code: `/**
 * @NApiVersion 2.1
 * @NScriptType MapReduceScript
 */
define(['N/query', 'N/record', 'N/log'], (query, record, log) => {

  const getInputData = () => query.runSuiteQL({
    query: \`SELECT tl.item AS item, tl.rate AS rate
           FROM transactionline tl
           JOIN transaction t ON t.id = tl.transaction
           WHERE t.type = 'CustInvc' AND tl.mainline = 'F'
           ORDER BY t.trandate DESC\`
  }).asMappedResults();

  const map = (ctx) => {
    const row = JSON.parse(ctx.value);
    ctx.write({ key: String(row.item), value: row.rate });
  };

  const reduce = (ctx) => {
    // newest first, so values[0] is the last sale price
    record.submitFields({
      type: record.Type.INVENTORY_ITEM,
      id: ctx.key,
      values: { custitem_last_sale_price: Number(ctx.values[0]) }
    });
  };

  const summarize = (summary) => {
    summary.reduceSummary.errors.iterator().each((key, err) => {
      log.error(\`Item \${key} failed\`, err);
      return true;
    });
  };

  return { getInputData, map, reduce, summarize };
});`,
  },
  {
    id: 'sl',
    label: 'Suitelet',
    file: 'sl_bin_onhand_report.js',
    intro: 'Renders a filterable report on GET and returns a CSV download when the user clicks Export.',
    code: `/**
 * @NApiVersion 2.1
 * @NScriptType Suitelet
 */
define(['N/ui/serverWidget', 'N/query', 'N/file'], (ui, query, file) => {

  const getRows = (location) => query.runSuiteQL({
    query: \`SELECT BUILTIN.DISPLAY(item) AS item,
                  BUILTIN.DISPLAY(binnumber) AS bin,
                  quantityonhand AS qty
           FROM itembinquantity
           WHERE location = ? AND quantityonhand > 0\`,
    params: [location]
  }).asMappedResults();

  const onRequest = ({ request, response }) => {
    const location = request.parameters.custpage_location || 1;
    const rows = getRows(location);

    if (request.parameters.export === 'T') {
      const csv = ['Item,Bin,On hand',
        ...rows.map(r => \`"\${r.item}","\${r.bin}",\${r.qty}\`)].join('\\n');
      return response.writeFile({
        file: file.create({ name: 'bin_onhand.csv', fileType: file.Type.CSV, contents: csv })
      });
    }

    const form = ui.createForm({ title: 'Bin On-Hand Report' });
    form.addField({ id: 'custpage_location', type: ui.FieldType.SELECT,
      label: 'Location', source: 'location' }).defaultValue = location;
    form.addSubmitButton({ label: 'Refresh' });

    const list = form.addSublist({ id: 'custpage_rows', type: ui.SublistType.LIST, label: 'Stock' });
    ['item', 'bin', 'qty'].forEach(id =>
      list.addField({ id: \`custpage_\${id}\`, type: ui.FieldType.TEXT, label: id }));
    rows.forEach((r, line) => ['item', 'bin', 'qty'].forEach(id =>
      list.setSublistValue({ id: \`custpage_\${id}\`, line, value: String(r[id] ?? '') })));

    response.writePage(form);
  };

  return { onRequest };
});`,
  },
  {
    id: 'rl',
    label: 'RESTlet',
    file: 'rl_item_info.js',
    intro: 'An endpoint a warehouse system calls to get item details and bin stock as JSON, with clear errors.',
    code: `/**
 * @NApiVersion 2.1
 * @NScriptType Restlet
 */
define(['N/query', 'N/log'], (query, log) => {

  const get = ({ sku }) => {
    if (!sku) return { ok: false, error: 'sku is required' };

    try {
      const [item] = query.runSuiteQL({
        query: 'SELECT id, itemid AS sku, displayname AS name FROM item WHERE itemid = ?',
        params: [sku]
      }).asMappedResults();

      if (!item) return { ok: false, error: \`No item with sku \${sku}\` };

      const bins = query.runSuiteQL({
        query: \`SELECT BUILTIN.DISPLAY(binnumber) AS bin, quantityonhand AS qty
               FROM itembinquantity WHERE item = ?\`,
        params: [item.id]
      }).asMappedResults();

      return { ok: true, item, bins };
    } catch (e) {
      log.error('Item lookup failed', e);
      return { ok: false, error: e.message };
    }
  };

  return { get };
});`,
  },
  {
    id: 'ue',
    label: 'User Event',
    file: 'ue_min_price_check.js',
    intro: 'Blocks a sales order from saving when a line is below minimum price, and names the line to fix.',
    code: `/**
 * @NApiVersion 2.1
 * @NScriptType UserEventScript
 */
define(['N/search', 'N/error'], (search, error) => {

  const beforeSubmit = ({ newRecord, type, UserEventType }) => {
    if (type === UserEventType.DELETE) return;

    const lines = newRecord.getLineCount({ sublistId: 'item' });
    for (let i = 0; i < lines; i++) {
      const item = newRecord.getSublistValue({ sublistId: 'item', fieldId: 'item', line: i });
      const rate = newRecord.getSublistValue({ sublistId: 'item', fieldId: 'rate', line: i });

      const { custitem_min_price: min } = search.lookupFields({
        type: search.Type.ITEM, id: item, columns: ['custitem_min_price']
      });

      if (min && rate < Number(min)) {
        throw error.create({
          name: 'BELOW_MIN_PRICE',
          message: \`Line \${i + 1}: rate \${rate} is below minimum \${min}.\`,
          notifyOff: true
        });
      }
    }
  };

  return { beforeSubmit };
});`,
  },
];
