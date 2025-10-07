import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

type Item = { text: string };
type Panel = { id: string; title: string; items?: Item[] };
type Group = { id: string; title: string; panels: Panel[] };

@Component({
  selector: 'app-terms',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './terms.component.html',
})
export class TermsComponent {
  nav = [
    { id: 'terms', label: 'Terms and Conditions' },
    { id: 'privacy', label: 'Privacy Policy' },
    { id: 'rg', label: 'Responsible Gaming' },
    { id: 'bonus', label: 'Bonus Terms' },
    { id: 'contacts', label: 'Contact Us' },
  ];

  activeTab: string = this.nav[0].id;
  setTab(id: string, ev?: Event) {
    ev?.preventDefault();
    this.activeTab = id;
    history.replaceState(null, '', `#${id}`);
  }
  isActive(id: string) { return this.activeTab === id; }

  groups: Group[] = [
    {
      id: 'registration',
      title: 'Registration And Account',
      panels: [
        {
          id: 'general-rules',
          title: 'General Rules',
          items: [
            { text: 'The first deposit bonus is 100% up to €200 + 70 Free Spins.' },
            { text: 'To receive a 100% bonus on the first deposit, players must deposit at least €20.' },
            { text: 'To receive a 100% bonus and 70 Free Spins on the first deposit, players need to make a deposit of €50 or more.' },
          ],
        },
        {
          id: 'create-account',
          title: 'Create An Account',
          items: [
            { text: 'The first deposit bonus is 100% up to €200 + 70 Free Spins.' },
            { text: 'To receive a 100% bonus on the first deposit, players must deposit at least €20.' },
            { text: 'To receive a 100% bonus and 70 Free Spins on the first deposit, players need to make a deposit of €50 or more.' },
          ],
        },
        {
          id: 'account-management',
          title: 'Service Account Management',
          items: [
            { text: 'The first deposit bonus is 100% up to €200 + 70 Free Spins.' },
            { text: 'To receive a 100% bonus on the first deposit, players must deposit at least €20.' },
            { text: 'To receive a 100% bonus and 70 Free Spins on the first deposit, players need to make a deposit of €50 or more.' },
          ],
        },
        {
          id: 'responsible-gaming',
          title: 'Responsible Gaming',
          items: [
            { text: 'The first deposit bonus is 100% up to €200 + 70 Free Spins.' },
            { text: 'To receive a 100% bonus on the first deposit, players must deposit at least €20.' },
            { text: 'To receive a 100% bonus and 70 Free Spins on the first deposit, players need to make a deposit of €50 or more.' },
          ],
        },
        {
          id: 'active-inactive',
          title: 'Active And Inactive Accounts',
          items: [
            { text: 'The first deposit bonus is 100% up to €200 + 70 Free Spins.' },
            { text: 'To receive a 100% bonus on the first deposit, players must deposit at least €20.' },
            { text: 'To receive a 100% bonus and 70 Free Spins on the first deposit, players need to make a deposit of €50 or more.' },
          ],
        },
      ],
    },
    {
      id: 'service-policies',
      title: 'Service Policies',
      panels: [
        { id: 'chargeback', title: 'Chargeback' },
        { id: 'close-account', title: 'Close An Account' },
        { id: 'deposit-rules', title: 'Deposit Rules' },
        { id: 'withdrawal', title: 'Withdrawal Policy' },
        { id: 'refund', title: 'Refund Policy' },
      ],
    },
    {
      id: 'deposits',
      title: 'Deposits & Withdrawals',
      panels: [
        { id: 'aml', title: 'Anti–Money Laundering Policy' },
        { id: 'liability', title: 'Disclaimer Of Liabilities' },
        { id: 'collusion', title: 'Collusion, Cheating, Fraud And Criminal Activity' },
        { id: 'termination', title: 'Closure Or Termination Of The Account' },
      ],
    },
  ];

  private openSet = new Set<string>();
  toggle(id: string) { this.openSet.has(id) ? this.openSet.delete(id) : this.openSet.add(id); }
  isOpen(id: string) { return this.openSet.has(id); }
}
