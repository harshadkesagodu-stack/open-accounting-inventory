
(function () {
  const links = [
    ["Dashboard", "dashboard.html", "▦"],
    ["Expenses", "index.html", "💸"],
    ["Cashbook", "cashbook.html", "📒"],
    ["Bank", "bank.html", "🏦"],
    ["Journal", "journal.html", "📝"],
    ["Ledger", "ledger.html", "📚"],
    ["Payments", "payments.html", "💳"],
    ["Sales", "sales.html", "🛒"],
    ["Invoices", "invoices.html", "🧾"],
    ["Quotations", "quotations.html", "📄"],
    ["Customers", "customers.html", "👥"],
    ["Receivables", "receivables.html", "📥"],
    ["Purchases", "purchases.html", "📦"],
    ["Purchase Orders", "purchase-orders.html", "📋"],
    ["Suppliers", "suppliers.html", "🏭"],
    ["Payables", "payables.html", "📤"],
    ["Inventory", "inventory.html", "🗃️"],
    ["Barcode", "barcode.html", "▥"],
    ["Stock Transfer", "stock-transfer.html", "🔄"],
    ["Stock Adjustment", "stock-adjustment.html", "⚖️"],
    ["Payroll", "payroll.html", "👨‍💼"],
    ["Employees", "employee-master.html", "🧑‍🤝‍🧑"],
    ["Budget", "budget.html", "🎯"],
    ["Assets", "assets.html", "🏢"],
    ["GST", "gst.html", "🧮"],
    ["Reports", "reports.html", "📈"],
    ["Backup", "backup.html", "💾"],
    ["Settings", "settings.html", "⚙️"]
  ];

  const style = document.createElement("style");

  style.textContent = `
    #openbooks-sidebar {
      position:fixed;
      top:0;
      left:0;
      width:245px;
      height:100vh;
      overflow-y:auto;
      background:#142b4a;
      color:white;
      padding:24px 14px;
      z-index:99999;
      font-family:Arial,sans-serif;
    }

    #openbooks-sidebar .ob-brand {
      font-size:25px;
      font-weight:bold;
      padding:0 13px;
    }

    #openbooks-sidebar .ob-brand span {
      color:#65a0ff;
    }

    #openbooks-sidebar .ob-sub {
      font-size:11px;
      color:#a8bdd8;
      padding:8px 13px 25px;
    }

    #openbooks-sidebar .ob-group {
      color:#8298b5;
      font-size:10px;
      font-weight:bold;
      letter-spacing:1px;
      padding:18px 13px 8px;
    }

    #openbooks-sidebar a {
      display:flex;
      gap:13px;
      align-items:center;
      padding:12px 14px;
      margin:3px 0;
      border-radius:8px;
      color:#d0dbea;
      text-decoration:none;
      font-size:14px;
    }

    #openbooks-sidebar a:hover {
      background:#263f62;
      color:white;
    }

    #openbooks-sidebar a.ob-active {
      background:#2e4d76;
      color:white;
      border-left:3px solid #65a0ff;
    }

    #openbooks-sidebar .ob-icon {
      width:23px;
      text-align:center;
    }

    body {
      margin-left:245px !important;
    }

    @media(max-width:700px) {
      #openbooks-sidebar {
        width:65px;
        padding:20px 7px;
      }

      #openbooks-sidebar .ob-brand {
        font-size:17px;
        padding:0 5px 20px;
      }

      #openbooks-sidebar .ob-brand span,
      #openbooks-sidebar .ob-sub,
      #openbooks-sidebar .ob-group,
      #openbooks-sidebar .ob-label {
        display:none;
      }

      #openbooks-sidebar a {
        justify-content:center;
        padding:13px 5px;
      }

      body {
        margin-left:65px !important;
      }
    }
  `;

  document.head.appendChild(style);

  const sidebar = document.createElement("aside");
  sidebar.id = "openbooks-sidebar";

  sidebar.innerHTML = `
    <div class="ob-brand">Open<span>Books</span></div>
    <div class="ob-sub">ACCOUNTING & INVENTORY</div>
  `;

  const groups = {
    "Dashboard": "WORKSPACE",
    "Expenses": "ACCOUNTING",
    "Sales": "SALES",
    "Purchases": "PURCHASES",
    "Inventory": "INVENTORY",
    "Payroll": "MANAGEMENT"
  };

  let currentGroup = "";

  links.forEach(item => {
    const name = item[0];
    const href = item[1];
    const icon = item[2];

    if (groups[name] && groups[name] !== currentGroup) {
      currentGroup = groups[name];

      const heading = document.createElement("div");
      heading.className = "ob-group";
      heading.textContent = currentGroup;
      sidebar.appendChild(heading);
    }

    const link = document.createElement("a");
    link.href = href;
    link.innerHTML = `
      <span class="ob-icon">${icon}</span>
      <span class="ob-label">${name}</span>
    `;

    const currentFile = location.pathname.split("/").pop();

    if (currentFile === href) {
      link.classList.add("ob-active");
    }

    sidebar.appendChild(link);
  });

  document.body.prepend(sidebar);
})();
