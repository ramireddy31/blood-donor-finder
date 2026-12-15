import { render, screen, fireEvent, within } from '@testing-library/react';
import App from './App';

const getCards = () => document.querySelectorAll('.donor-card');

test('shows all donors and the stats on first render', () => {
  render(<App />);
  expect(screen.getByText('Blood Donor Finder')).toBeInTheDocument();
  expect(getCards()).toHaveLength(10);
  expect(screen.getByText('Total Donors').nextSibling).toHaveTextContent('10');
  expect(screen.getByText('Available Donors').nextSibling).toHaveTextContent('6');
});

test('filters donors by blood group', () => {
  render(<App />);
  fireEvent.change(screen.getByLabelText('Filter by Blood Group'), {
    target: { value: 'O+' },
  });
  const cards = getCards();
  expect(cards).toHaveLength(2);
  cards.forEach((card) => expect(card).toHaveTextContent('O+'));
});

test('searches donors by city, ignoring case', () => {
  render(<App />);
  fireEvent.change(screen.getByLabelText('Search by City'), {
    target: { value: 'howemouth' },
  });
  expect(getCards()).toHaveLength(1);
  expect(screen.getByText('saketh')).toBeInTheDocument();
});

test('shows a message when no donor matches', () => {
  render(<App />);
  fireEvent.change(screen.getByLabelText('Search by City'), {
    target: { value: 'nowhere' },
  });
  expect(screen.getByText('No donors found.')).toBeInTheDocument();
});

test('sorts donors by name', () => {
  render(<App />);
  fireEvent.change(screen.getByLabelText('Sort Donors'), {
    target: { value: 'name' },
  });
  const names = [...getCards()].map((card) => card.querySelector('h3').textContent);
  expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b)));
});

test('unavailable donors cannot be contacted', () => {
  render(<App />);
  const card = screen.getByText('venkat').closest('.donor-card');
  expect(within(card).getByRole('button')).toBeDisabled();
});

test('requesting help from an available donor shows a confirmation', () => {
  window.alert = jest.fn();
  render(<App />);
  const card = screen.getByText('rami reddy').closest('.donor-card');
  fireEvent.click(within(card).getByRole('button', { name: 'Request Help' }));
  expect(window.alert).toHaveBeenCalledWith('Help request sent to rami reddy');
});
