/**
 * ==========================================================================
 * BREAKPOINT SNOOKER & POOL CLUB — MEMBER & ADMIN DASHBOARD ENGINE (dashboard.js)
 * Controls:
 * 1. Collapsible Sidebar & Notification Drawer
 * 2. Member Table Booking Floor Plan & Instant Reservation Modal
 * 3. Member My Bookings Tabs (Upcoming, Past, Cancelled) & Reschedule/Cancel
 * 4. Member Hours Tracker Charts (Weekly/Monthly Hours, Peak Days, Goal Setter)
 * 5. Member Membership Upgrade/Downgrade, Freeze Toggle & Referral Copy
 * 6. Admin Bookings Approval/Cancellation, Table Status Switcher & Analytics Charts
 * ==========================================================================
 */
(function () {
  'use strict';

  /**
   * 1. Collapsible Dashboard Sidebar & Topbar Notifications
   */
  function initDashboardShell() {
    const shell = document.querySelector('.dashboard-shell');
    const sidebar = document.querySelector('.dashboard-sidebar');
    const collapseBtn = document.getElementById('sidebar-collapse-btn');
    if (shell && collapseBtn) {
      const saved = localStorage.getItem('bp_sidebar_collapsed') === 'true';
      shell.classList.toggle('sidebar-collapsed', saved);

      collapseBtn.addEventListener('click', () => {
        const next = !shell.classList.contains('sidebar-collapsed');
        shell.classList.toggle('sidebar-collapsed', next);
        localStorage.setItem('bp_sidebar_collapsed', String(next));
      });
    }

    if (sidebar) {
      const headerRow = sidebar.querySelector(':scope > div:first-child > div:first-child');
      if (headerRow && !headerRow.querySelector('.dash-navbar-actions')) {
        const menuIcon = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>';
        const closeIcon = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';

        const actionsWrap = document.createElement('div');
        actionsWrap.className = 'dash-navbar-actions';

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'icon-toggle dash-mobile-menu-btn';
        btn.setAttribute('aria-label', 'Toggle Dashboard Menu');
        btn.setAttribute('aria-expanded', 'false');
        btn.innerHTML = menuIcon;
        actionsWrap.appendChild(btn);
        headerRow.appendChild(actionsWrap);

        btn.addEventListener('click', () => {
          const isOpen = sidebar.classList.toggle('is-mobile-open');
          btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
          btn.innerHTML = isOpen ? closeIcon : menuIcon;
        });

        // Keep Theme + RTL inside the side menu (.dashboard-sidebar) at all widths,
        // and place Bell in the sticky navbar on <1024px or .dashboard-topbar on >=1024px.
        const topbarActions = document.querySelector('.dashboard-topbar > div:last-child');
        const footerBlock = sidebar.querySelector(':scope > div:last-child');
        if (topbarActions) {
          const themeBtn = topbarActions.querySelector('[data-theme-toggle]');
          const rtlBtn = topbarActions.querySelector('[data-rtl-toggle]');
          const bellLink = topbarActions.querySelector('a[aria-label="Notifications"]');
          const firstTopbarChild = topbarActions.firstChild;

          let menuControls = sidebar.querySelector('.dash-menu-controls');
          if (!menuControls && footerBlock && (themeBtn || rtlBtn)) {
            menuControls = document.createElement('div');
            menuControls.className = 'dash-menu-controls';
            if (themeBtn) menuControls.appendChild(themeBtn);
            if (rtlBtn) menuControls.appendChild(rtlBtn);
            footerBlock.insertBefore(menuControls, footerBlock.firstChild);
          }

          const mq = window.matchMedia('(max-width: 1023.98px)');
          function placeBell(isMobile) {
            if (!bellLink) return;
            if (isMobile) {
              actionsWrap.insertBefore(bellLink, btn);
            } else {
              topbarActions.insertBefore(bellLink, firstTopbarChild);
            }
          }
          placeBell(mq.matches);
          if (mq.addEventListener) {
            mq.addEventListener('change', (e) => placeBell(e.matches));
          } else if (mq.addListener) {
            mq.addListener((e) => placeBell(e.matches));
          }
        }
      }
    }
  }

  /**
   * 2. Member Dashboard Book Table Floor Plan & Confirmation Modal
   */
  function initDashboardFloorPlan() {
    const floorGrid = document.getElementById('dash-floorplan-grid');
    if (!floorGrid) return;

    const selectedLabel = document.getElementById('dash-selected-table-label');
    const selectedRate = document.getElementById('dash-selected-table-rate');
    const confirmBtn = document.getElementById('dash-confirm-booking-btn');
    const modal = document.getElementById('dash-booking-modal');
    const modalTable = document.getElementById('modal-booked-table');

    let currentTable = 'Table #01 — 12ft Star Heated-Slate';
    let currentRate = '₹550 / hr (Member Rate)';

    floorGrid.querySelectorAll('.table-slot-btn[data-status="available"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        floorGrid.querySelectorAll('.table-slot-btn').forEach((b) => b.classList.remove('is-selected'));
        btn.classList.add('is-selected');
        currentTable = btn.getAttribute('data-table-name') || currentTable;
        currentRate = btn.getAttribute('data-table-rate') || currentRate;
        if (selectedLabel) selectedLabel.textContent = currentTable;
        if (selectedRate) selectedRate.textContent = currentRate;
      });
    });

    if (confirmBtn && modal) {
      confirmBtn.addEventListener('click', () => {
        if (modalTable) modalTable.textContent = `${currentTable} (${currentRate})`;
        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');
      });
    }

    document.querySelectorAll('[data-modal-close]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.club-modal.is-open').forEach((m) => {
          m.classList.remove('is-open');
          m.setAttribute('aria-hidden', 'true');
        });
      });
    });
  }

  /**
   * 3. Member My Bookings Tabs (Upcoming / Past / Cancelled) & Row Actions
   */
  function initMyBookingsTabs() {
    const tabBtns = document.querySelectorAll('[data-booking-tab]');
    const rows = document.querySelectorAll('[data-booking-status]');
    if (!tabBtns.length) return;

    tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const status = btn.getAttribute('data-booking-tab');
        tabBtns.forEach((b) => {
          b.classList.toggle('btn-primary', b === btn);
          b.classList.toggle('btn-ghost', b !== btn);
        });
        rows.forEach((row) => {
          const rowStatus = row.getAttribute('data-booking-status');
          row.style.display = (status === 'all' || rowStatus === status) ? '' : 'none';
        });
      });
    });

    // Cancel booking button action
    document.querySelectorAll('[data-cancel-booking]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const row = btn.closest('tr');
        if (!row) return;
        row.setAttribute('data-booking-status', 'cancelled');
        const badge = row.querySelector('.status-badge');
        if (badge) {
          badge.textContent = 'Cancelled';
          badge.style.color = 'var(--status-occupied)';
        }
        btn.disabled = true;
        btn.textContent = 'Cancelled';
      });
    });
  }

  /**
   * 4. Member Hours Tracker Charts & Weekly/Monthly Switcher
   */
  function initHoursTrackerCharts() {
    const chartBox = document.getElementById('hours-played-chart');
    const breakdownBox = document.getElementById('table-preference-breakdown');
    if (!chartBox || !window.BreakPointCharts) return;

    const datasets = {
      weekly: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        data: [2.5, 1.5, 3.0, 2.0, 4.5, 5.0, 3.5],
        unit: 'h'
      },
      monthly: {
        labels: ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'],
        data: [34, 42, 38, 49, 54, 46],
        unit: 'h'
      }
    };

    window.BreakPointCharts.renderBarChart(chartBox, datasets.weekly);

    if (breakdownBox) {
      window.BreakPointCharts.renderBreakdown(breakdownBox, [
        { label: '12ft Star Heated-Slate Snooker (Table #01 & #03)', value: '64% (29.5 hrs)', percent: 64 },
        { label: 'The Sovereign VIP Private Salon', value: '22% (10.0 hrs)', percent: 22 },
        { label: '9ft Diamond Pro-Am American 9-Ball', value: '14% (6.5 hrs)', percent: 14 }
      ]);
    }

    document.querySelectorAll('[data-chart-period]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const period = btn.getAttribute('data-chart-period');
        document.querySelectorAll('[data-chart-period]').forEach((b) => {
          b.classList.toggle('btn-primary', b === btn);
          b.classList.toggle('btn-ghost', b !== btn);
        });
        if (datasets[period]) {
          window.BreakPointCharts.renderBarChart(chartBox, datasets[period]);
        }
      });
    });

    // Monthly Hours Goal Setter
    const goalInput = document.getElementById('hours-goal-input');
    const goalSaveBtn = document.getElementById('hours-goal-save');
    const goalStatus = document.getElementById('hours-goal-status');
    if (goalInput && goalSaveBtn && goalStatus) {
      goalSaveBtn.addEventListener('click', () => {
        const val = parseInt(goalInput.value, 10) || 50;
        const pct = Math.min(100, Math.round((46 / val) * 100));
        goalStatus.textContent = `46 of ${val} hrs completed this month (${pct}% of target)`;
      });
    }
  }

  /**
   * 5. Membership Plan Upgrade, Freeze & Referral Code Copy
   */
  function initMembershipActions() {
    const copyBtn = document.getElementById('copy-referral-btn');
    const refCodeEl = document.getElementById('member-referral-code');
    if (copyBtn && refCodeEl) {
      copyBtn.addEventListener('click', () => {
        const code = refCodeEl.textContent.trim();
        if (navigator.clipboard) {
          navigator.clipboard.writeText(code);
        }
        copyBtn.textContent = 'Copied: ' + code;
      });
    }

    const freezeBtn = document.getElementById('freeze-membership-btn');
    const freezeStatus = document.getElementById('membership-status-pill');
    if (freezeBtn && freezeStatus) {
      freezeBtn.addEventListener('click', () => {
        const isFrozen = freezeStatus.getAttribute('data-frozen') === 'true';
        freezeStatus.setAttribute('data-frozen', isFrozen ? 'false' : 'true');
        freezeStatus.textContent = isFrozen ? 'Active — Pro Century Plan' : 'Paused (Frozen for 14 Days)';
        freezeBtn.textContent = isFrozen ? 'Freeze Membership' : 'Resume Membership';
      });
    }
  }

  /**
   * 6. Admin Dashboard Controls & Revenue Analytics Charts
   */
  function initAdminControls() {
    // Admin Bookings Approve / Reject buttons
    document.querySelectorAll('[data-admin-approve]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const row = btn.closest('tr');
        if (!row) return;
        const badge = row.querySelector('.admin-status-cell');
        if (badge) {
          badge.textContent = 'Approved & Checked-In';
          badge.style.color = 'var(--status-available)';
        }
      });
    });

    // Admin Table Status Cycler (Available -> Maintenance -> Occupied)
    document.querySelectorAll('[data-cycle-table-status]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const card = btn.closest('.club-card');
        if (!card) return;
        const badge = card.querySelector('[data-table-badge]');
        if (!badge) return;
        const current = badge.getAttribute('data-table-badge');
        const next = current === 'available' ? 'maintenance' : (current === 'maintenance' ? 'occupied' : 'available');
        badge.setAttribute('data-table-badge', next);
        badge.textContent = next.toUpperCase();
      });
    });

    // Admin Revenue & Occupancy Charts on admin-reports.html or admin-dashboard.html
    const revChart = document.getElementById('admin-revenue-chart');
    const revBreakdown = document.getElementById('admin-revenue-breakdown');
    if (revChart && window.BreakPointCharts) {
      window.BreakPointCharts.renderBarChart(revChart, {
        labels: ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'],
        data: [6.4, 7.1, 6.8, 8.2, 8.9, 9.6],
        unit: 'L'
      });
    }
    if (revBreakdown && window.BreakPointCharts) {
      window.BreakPointCharts.renderBreakdown(revBreakdown, [
        { label: 'Table Hourly Bookings & VIP Salons', value: '₹5,42,000 (56%)', percent: 56 },
        { label: 'Annual & Monthly Club Memberships', value: '₹2,68,000 (28%)', percent: 28 },
        { label: 'Tournaments, Pro-Shop & Artisanal Bar', value: '₹1,54,000 (16%)', percent: 16 }
      ]);
    }
  }

  function initAllDashboard() {
    initDashboardShell();
    initDashboardFloorPlan();
    initMyBookingsTabs();
    initHoursTrackerCharts();
    initMembershipActions();
    initAdminControls();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAllDashboard);
  } else {
    initAllDashboard();
  }
})();
