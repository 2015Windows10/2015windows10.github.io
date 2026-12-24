(() => {
  const BASE_TAX = 40;
  const TIER_REDUCTIONS = { none: 0, vip: 30, svip: 40 };
  const saleInput = document.querySelector('#sale-price');
  const buyInput = document.querySelector('#buy-price');
  const voucherInput = document.querySelector('#voucher');
  const benefitOptions = [...document.querySelectorAll('.benefit-option')];
  let selectedTier = 'none';

  const parseAmount = (value) => {
    const digits = String(value).replace(/[^\d]/g, '');
    return digits ? Number(digits) : 0;
  };
  const formatNumber = (value) => Math.floor(value).toLocaleString('en-US');
  const formatPercent = (value) => `${Number.isInteger(value) ? value : value.toFixed(2).replace(/0+$/, '').replace(/\.$/, '')}%`;

  function updateMarket() {
    const salePrice = parseAmount(saleInput.value);
    const buyPrice = parseAmount(buyInput.value);
    const hasBuyPrice = buyInput.value.trim() !== '';
    const voucher = Math.min(100, Math.max(0, Number(voucherInput.value) || 0));
    const reduction = Math.min(100, (TIER_REDUCTIONS[selectedTier] || 0) + voucher);
    const effectiveTax = BASE_TAX * (100 - reduction) / 100;
    const fee = Math.floor(salePrice * effectiveTax / 100);
    const received = salePrice - fee;

    document.querySelector('#received').textContent = formatNumber(received);
    document.querySelector('#result-sale').textContent = `${formatNumber(salePrice)} BP`;
    document.querySelector('#result-reduction').textContent = formatPercent(reduction);
    document.querySelector('#result-effective').textContent = formatPercent(effectiveTax);
    document.querySelector('#result-fee').textContent = `${formatNumber(fee)} BP`;

    const profitBox = document.querySelector('#profit-box');
    profitBox.hidden = !hasBuyPrice;
    if (hasBuyPrice) {
      const profit = received - buyPrice;
      const label = profit >= 0 ? 'ESTIMATED PROFIT' : 'ESTIMATED LOSS';
      document.querySelector('#profit-label').textContent = label;
      document.querySelector('#result-profit').textContent = `${formatNumber(Math.abs(profit))} BP`;
      profitBox.classList.toggle('loss', profit < 0);
      profitBox.querySelector('.profit-icon').textContent = profit >= 0 ? '↗' : '↘';
    }
  }

  function prettyAmountInput(input) {
    const cursorAtEnd = input.selectionStart === input.value.length;
    const digits = input.value.replace(/[^\d]/g, '');
    input.value = digits ? Number(digits).toLocaleString('en-US') : '';
    if (cursorAtEnd) input.setSelectionRange(input.value.length, input.value.length);
  }

  [saleInput, buyInput].forEach((input) => {
    input.addEventListener('input', () => {
      prettyAmountInput(input);
      updateMarket();
    });
  });
  voucherInput.addEventListener('input', () => {
    const value = Number(voucherInput.value);
    if (value > 100) voucherInput.value = '100';
    if (value < 0) voucherInput.value = '0';
    updateMarket();
  });
  benefitOptions.forEach((option) => {
    option.addEventListener('click', () => {
      selectedTier = option.dataset.tier;
      benefitOptions.forEach((item) => {
        const selected = item === option;
        item.classList.toggle('selected', selected);
        item.setAttribute('aria-checked', String(selected));
      });
      updateMarket();
    });
  });
  document.querySelector('#reset-market').addEventListener('click', () => {
    saleInput.value = '';
    buyInput.value = '';
    voucherInput.value = '0';
    selectedTier = 'none';
    benefitOptions.forEach((item) => {
      const selected = item.dataset.tier === 'none';
      item.classList.toggle('selected', selected);
      item.setAttribute('aria-checked', String(selected));
    });
    updateMarket();
    saleInput.focus();
  });

  const salaryFields = document.querySelector('#salary-inputs');
  for (let player = 1; player <= 11; player += 1) {
    const field = document.createElement('div');
    field.className = 'salary-field';
    const label = document.createElement('label');
    const input = document.createElement('input');
    label.htmlFor = `salary-${player}`;
    label.textContent = `PLAYER ${String(player).padStart(2, '0')}`;
    input.id = `salary-${player}`;
    input.type = 'text';
    input.inputMode = 'numeric';
    input.placeholder = '0 BP';
    input.autocomplete = 'off';
    input.setAttribute('aria-label', `Player ${player} salary in BP`);
    input.addEventListener('input', () => {
      prettyAmountInput(input);
      updateSalary();
    });
    field.append(label, input);
    salaryFields.append(field);
  }

  function updateSalary() {
    const inputs = [...salaryFields.querySelectorAll('input')];
    const total = inputs.reduce((sum, input) => sum + parseAmount(input.value), 0);
    const count = inputs.filter((input) => input.value.trim() !== '').length;
    document.querySelector('#salary-total').innerHTML = `${formatNumber(total)} <small>BP</small>`;
    document.querySelector('#salary-count').textContent = `${count} / 11 PLAYERS`;
  }

  prettyAmountInput(saleInput);
  updateMarket();
  updateSalary();
})();
