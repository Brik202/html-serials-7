const serials = [
  {
    id: 1,
    name: 'Во все тяжкие (Breaking Bad)',
    genre: 'Криминал',
    country: 'США',
    seasons: 5,
    rating: 9.5,
    status: 'Завершён',
  },
  {
    id: 2,
    name: 'Игра престолов (Game of Thrones)',
    genre: 'Фэнтези',
    country: 'США',
    seasons: 8,
    rating: 9.2,
    status: 'Завершён',
  },
  {
    id: 3,
    name: 'Тьма (Dark)',
    genre: 'Фантастика',
    country: 'Германия',
    seasons: 3,
    rating: 8.7,
    status: 'Завершён',
  },

  {
    id: 4,
    name: 'Очень странные дела (Stranger Things)',
    genre: 'Фантастика',
    country: 'США',
    seasons: 4,
    rating: 8.6,
    status: 'Продолжается',
  },
  {
    id: 5,
    name: 'Шерлок (Sherlock)',
    genre: 'Детектив',
    country: 'Великобритания',
    seasons: 4,
    rating: 9.1,
    status: 'Завершён',
  },
  {
    id: 6,
    name: 'Друзья (Friends)',
    genre: 'Комедия',
    country: 'США',
    seasons: 10,
    rating: 8.9,
    status: 'Завершён',
  },
  {
    id: 7,
    name: 'Доктор Хаус (House M.D.)',
    genre: 'Драма',
    country: 'США',
    seasons: 8,
    rating: 8.7,
    status: 'Завершён',
  },
  {
    id: 8,
    name: 'Мандалорец (The Mandalorian)',
    genre: 'Фантастика',
    country: 'США',
    seasons: 3,
    rating: 8.6,
    status: 'Продолжается',
  },
  {
    id: 9,
    name: 'Ведьмак (The Witcher)',
    genre: 'Фэнтези',
    country: 'США',
    seasons: 3,
    rating: 8.0,
    status: 'Продолжается',
  },
  {
    id: 10,
    name: 'Карточный домик (House of Cards)',
    genre: 'Драма',
    country: 'США',
    seasons: 6,
    rating: 8.6,
    status: 'Завершён',
  },
  {
    id: 11,
    name: 'Лучше звоните Солу (Better Call Saul)',
    genre: 'Криминал',
    country: 'США',
    seasons: 6,
    rating: 9.0,
    status: 'Завершён',
  },
  {
    id: 12,
    name: 'Офис (The Office)',
    genre: 'Комедия',
    country: 'США',
    seasons: 9,
    rating: 9.0,
    status: 'Завершён',
  },
  {
    id: 13,
    name: 'Чёрное зеркало (Black Mirror)',
    genre: 'Фантастика',
    country: 'Великобритания',
    seasons: 6,
    rating: 8.7,
    status: 'Продолжается',
  },
  {
    id: 14,
    name: 'Нарко (Narcos)',
    genre: 'Криминал',
    country: 'США',
    seasons: 3,
    rating: 8.8,
    status: 'Завершён',
  },
  {
    id: 15,
    name: 'Клан Сопрано (The Sopranos)',
    genre: 'Криминал',
    country: 'США',
    seasons: 6,
    rating: 9.2,
    status: 'Завершён',
  },
  {
    id: 16,
    name: 'Фарго (Fargo)',
    genre: 'Криминал',
    country: 'США',
    seasons: 5,
    rating: 8.9,
    status: 'Продолжается',
  },
  {
    id: 17,
    name: 'Корона (The Crown)',
    genre: 'Драма',
    country: 'Великобритания',
    seasons: 6,
    rating: 8.6,
    status: 'Завершён',
  },
  {
    id: 18,
    name: 'Эйфория (Euphoria)',
    genre: 'Драма',
    country: 'США',
    seasons: 2,
    rating: 8.3,
    status: 'Продолжается',
  },
  {
    id: 19,
    name: 'Люцифер (Lucifer)',
    genre: 'Фэнтези',
    country: 'США',
    seasons: 6,
    rating: 8.1,
    status: 'Завершён',
  },
  {
    id: 20,
    name: 'Бумажный дом (La Casa de Papel)',
    genre: 'Криминал',
    country: 'Испания',
    seasons: 5,
    rating: 8.2,
    status: 'Завершён',
  },
];

const sortFields = [
  { value: 'name', label: 'Название' },
  { value: 'genre', label: 'Жанр' },
  { value: 'country', label: 'Страна' },
  { value: 'seasons', label: 'Сезонов' },
  { value: 'rating', label: 'Рейтинг' },
  { value: 'status', label: 'Статус' },
];

function normalizeValue(value) {
  return String(value).trim().toLowerCase();
}

function parseOptionalNumber(value) {
  const preparedValue = String(value ?? '').replace(',', '.').trim();

  if (preparedValue === '') {
    return null;
  }

  const numberValue = Number(preparedValue);
  return Number.isFinite(numberValue) ? numberValue : null;
}

function renderTable(rows) {
  const tableBody = document.querySelector('#serials-table tbody');

  if (!tableBody) {
    return;
  }

  tableBody.innerHTML = '';

  rows.forEach((serial) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${serial.id}</td>
      <td>${serial.name}</td>
      <td>${serial.genre}</td>
      <td>${serial.country}</td>
      <td>${serial.seasons}</td>
      <td>${serial.rating.toFixed(1)}</td>
      <td>${serial.status}</td>
    `;
    tableBody.appendChild(row);
  });
}

function getFilterValues() {
  return {
    name: normalizeValue(document.getElementById('filter-name')?.value ?? ''),
    genre: normalizeValue(document.getElementById('filter-genre')?.value ?? ''),
    country: normalizeValue(document.getElementById('filter-country')?.value ?? ''),
    status: normalizeValue(document.getElementById('filter-status')?.value ?? ''),
    seasonsMin: parseOptionalNumber(document.getElementById('filter-seasons-min')?.value),
    seasonsMax: parseOptionalNumber(document.getElementById('filter-seasons-max')?.value),
    ratingMin: parseOptionalNumber(document.getElementById('filter-rating-min')?.value),
    ratingMax: parseOptionalNumber(document.getElementById('filter-rating-max')?.value),
  };
}

function isNumberInRange(value, min, max) {
  return (min === null || value >= min) && (max === null || value <= max);
}

function applyFilters(rows, filters) {
  return rows.filter((serial) => {
    return normalizeValue(serial.name).includes(filters.name)
      && normalizeValue(serial.genre).includes(filters.genre)
      && normalizeValue(serial.country).includes(filters.country)
      && normalizeValue(serial.status).includes(filters.status)
      && isNumberInRange(serial.seasons, filters.seasonsMin, filters.seasonsMax)
      && isNumberInRange(serial.rating, filters.ratingMin, filters.ratingMax);
  });
}

function compareSerials(firstSerial, secondSerial, field) {
  const firstValue = firstSerial[field];
  const secondValue = secondSerial[field];

  if (typeof firstValue === 'number' && typeof secondValue === 'number') {
    return firstValue - secondValue;
  }

  return String(firstValue).localeCompare(String(secondValue), 'ru', { sensitivity: 'base' });
}

function getSortLevels() {
  const levels = [];

  for (let index = 1; index <= 4; index += 1) {
    const field = document.getElementById(`sort-level-${index}`)?.value ?? '';
    const desc = document.getElementById(`sort-desc-${index}`)?.checked ?? false;

    if (field) {
      levels.push({ field, desc });
    }
  }

  return levels;
}

function applySorting(rows, sortLevels) {
  if (!sortLevels.length) {
    return [...rows];
  }

  return [...rows].sort((firstSerial, secondSerial) => {
    for (const level of sortLevels) {
      const result = compareSerials(firstSerial, secondSerial, level.field);

      if (result !== 0) {
        return level.desc ? -result : result;
      }
    }

    return firstSerial.id - secondSerial.id;
  });
}

function buildOptions(currentValue, usedFields) {
  const defaultOption = '<option value="">Не выбрано</option>';
  const fieldOptions = sortFields
    .filter((field) => !usedFields.has(field.value) || field.value === currentValue)
    .map((field) => `<option value="${field.value}">${field.label}</option>`)
    .join('');

  return defaultOption + fieldOptions;
}

function updateSortSelects() {
  const selects = Array.from(document.querySelectorAll('.js-sort-field'));
  const selectedFields = [];

  selects.forEach((select) => {
    const previousSelections = new Set(selectedFields);
    const currentValue = select.value;

    select.innerHTML = buildOptions(currentValue, previousSelections);

    if (sortFields.some((field) => field.value === currentValue) && !previousSelections.has(currentValue)) {
      select.value = currentValue;
      selectedFields.push(currentValue);
    } else {
      select.value = '';
    }
  });
}


let visibleSerials = [...serials];

const chartFields = [
  { value: 'id', label: '№', type: 'number' },
  { value: 'name', label: 'Название', type: 'string' },
  { value: 'genre', label: 'Жанр', type: 'string' },
  { value: 'country', label: 'Страна', type: 'string' },
  { value: 'seasons', label: 'Сезонов', type: 'number' },
  { value: 'rating', label: 'Рейтинг', type: 'number' },
  { value: 'status', label: 'Статус', type: 'string' },
];

function getChartFieldMeta(fieldName) {
  return chartFields.find((field) => field.value === fieldName);
}

function getChartLabel(fieldName) {
  return getChartFieldMeta(fieldName)?.label ?? fieldName;
}

function formatChartValue(value) {
  if (typeof value === 'number') {
    return String(value);
  }

  return String(value ?? '');
}

function shortenLabel(value, maxLength = 20) {
  const text = formatChartValue(value);

  if (text.length <= maxLength) {
    return text;
  }

  return `${text.slice(0, maxLength - 1)}…`;
}

function fillChartFieldSelects() {
  const xSelect = document.getElementById('chart-x-field');
  const ySelect = document.getElementById('chart-y-field');

  if (!xSelect || !ySelect) {
    return;
  }

  xSelect.innerHTML = chartFields
    .map((field) => `<option value="${field.value}">${field.label}</option>`)
    .join('');

  ySelect.innerHTML = chartFields
    .filter((field) => field.type === 'number' && field.value !== 'id')
    .map((field) => `<option value="${field.value}">${field.label}</option>`)
    .join('');

  xSelect.value = 'name';
  ySelect.value = 'seasons';
}

function getPointKey(serial, index) {
  return `${index}-${serial.id}`;
}

function showChartMessage(svg, width, height, message) {
  svg.selectAll('*').remove();
  svg
    .append('text')
    .attr('x', width / 2)
    .attr('y', height / 2)
    .attr('text-anchor', 'middle')
    .attr('class', 'chart-empty-message')
    .text(message);
}

function renderVisualization(rows = visibleSerials) {
  const chartElement = document.getElementById('serials-chart');
  const tooltipElement = document.getElementById('chart-tooltip');

  if (!chartElement) {
    return;
  }

  const width = 960;
  const height = 520;

  if (typeof d3 === 'undefined') {
    chartElement.setAttribute('viewBox', `0 0 ${width} ${height}`);
    chartElement.innerHTML = '<text x="20" y="40">Не удалось загрузить библиотеку D3.js.</text>';
    return;
  }

  const margin = { top: 55, right: 35, bottom: 130, left: 80 };
  const innerWidth = width - margin.left - margin.right;
  const innerHeight = height - margin.top - margin.bottom;
  const svg = d3.select(chartElement).attr('viewBox', `0 0 ${width} ${height}`);

  const chartType = document.getElementById('chart-type')?.value ?? 'bar';
  const xField = document.getElementById('chart-x-field')?.value ?? 'name';
  const yField = document.getElementById('chart-y-field')?.value ?? 'seasons';
  const xMeta = getChartFieldMeta(xField);
  const yMeta = getChartFieldMeta(yField);

  const preparedRows = rows
    .map((serial, index) => ({ ...serial, chartIndex: index }))
    .filter((serial) => Number.isFinite(Number(serial[yField])));

  if (!xMeta || !yMeta || !preparedRows.length) {
    showChartMessage(svg, width, height, 'Нет данных для построения диаграммы');
    return;
  }

  svg.selectAll('*').remove();

  const chart = svg
    .append('g')
    .attr('transform', `translate(${margin.left}, ${margin.top})`);

  const yMax = d3.max(preparedRows, (serial) => Number(serial[yField])) ?? 0;
  const yScale = d3.scaleLinear()
    .domain([0, yMax])
    .nice()
    .range([innerHeight, 0]);

  const isLinearX = xMeta.type === 'number' && chartType !== 'bar';
  let xScale;
  let xAxis;
  let getXPosition;

  if (isLinearX) {
    const xExtent = d3.extent(preparedRows, (serial) => Number(serial[xField]));
    const left = xExtent[0] ?? 0;
    const right = xExtent[1] ?? 1;
    xScale = d3.scaleLinear()
      .domain(left === right ? [left - 1, right + 1] : [left, right])
      .nice()
      .range([0, innerWidth]);
    xAxis = d3.axisBottom(xScale).ticks(8);
    getXPosition = (serial) => xScale(Number(serial[xField]));
  } else if (chartType === 'bar') {
    xScale = d3.scaleBand()
      .domain(preparedRows.map(getPointKey))
      .range([0, innerWidth])
      .padding(0.22);
    xAxis = d3.axisBottom(xScale).tickFormat((key) => {
      const index = Number(String(key).split('-')[0]);
      return shortenLabel(preparedRows[index]?.[xField] ?? '');
    });
    getXPosition = (serial) => (xScale(getPointKey(serial, serial.chartIndex)) ?? 0) + xScale.bandwidth() / 2;
  } else {
    xScale = d3.scalePoint()
      .domain(preparedRows.map(getPointKey))
      .range([0, innerWidth])
      .padding(0.5);
    xAxis = d3.axisBottom(xScale).tickFormat((key) => {
      const index = Number(String(key).split('-')[0]);
      return shortenLabel(preparedRows[index]?.[xField] ?? '');
    });
    getXPosition = (serial) => xScale(getPointKey(serial, serial.chartIndex)) ?? 0;
  }

  chart.append('g')
    .attr('class', 'chart-grid')
    .call(d3.axisLeft(yScale).tickSize(-innerWidth).tickFormat(''));

  const xAxisGroup = chart.append('g')
    .attr('class', 'chart-axis')
    .attr('transform', `translate(0, ${innerHeight})`)
    .call(xAxis);

  if (!isLinearX) {
    xAxisGroup.selectAll('text')
      .attr('transform', 'rotate(-35)')
      .attr('text-anchor', 'end')
      .attr('dx', '-0.7em')
      .attr('dy', '0.25em');
  }

  chart.append('g')
    .attr('class', 'chart-axis')
    .call(d3.axisLeft(yScale).ticks(8));

  svg.append('text')
    .attr('class', 'chart-title')
    .attr('x', width / 2)
    .attr('y', 28)
    .attr('text-anchor', 'middle')
    .text(`${getChartLabel(yField)} по полю «${getChartLabel(xField)}»`);

  svg.append('text')
    .attr('class', 'chart-axis-label')
    .attr('x', margin.left + innerWidth / 2)
    .attr('y', height - 25)
    .attr('text-anchor', 'middle')
    .text(getChartLabel(xField));

  svg.append('text')
    .attr('class', 'chart-axis-label')
    .attr('transform', 'rotate(-90)')
    .attr('x', -(margin.top + innerHeight / 2))
    .attr('y', 22)
    .attr('text-anchor', 'middle')
    .text(getChartLabel(yField));

  const tooltip = d3.select(tooltipElement);

  function showTooltip(event, serial) {
    if (!tooltipElement) {
      return;
    }

    tooltip
      .style('display', 'block')
      .style('left', `${event.offsetX + 14}px`)
      .style('top', `${event.offsetY + 14}px`)
      .html(`
        <strong>${serial.name}</strong><br>
        ${getChartLabel(xField)}: ${formatChartValue(serial[xField])}<br>
        ${getChartLabel(yField)}: ${formatChartValue(serial[yField])}
      `);
  }

  function hideTooltip() {
    tooltip.style('display', 'none');
  }

  if (chartType === 'bar') {
    chart.selectAll('.chart-bar')
      .data(preparedRows)
      .join('rect')
      .attr('class', 'chart-bar')
      .attr('x', (serial) => xScale(getPointKey(serial, serial.chartIndex)) ?? 0)
      .attr('y', (serial) => yScale(Number(serial[yField])))
      .attr('width', xScale.bandwidth())
      .attr('height', (serial) => innerHeight - yScale(Number(serial[yField])))
      .on('mousemove', showTooltip)
      .on('mouseleave', hideTooltip);
  }

  if (chartType === 'scatter') {
    chart.selectAll('.chart-point')
      .data(preparedRows)
      .join('circle')
      .attr('class', 'chart-point')
      .attr('cx', getXPosition)
      .attr('cy', (serial) => yScale(Number(serial[yField])))
      .attr('r', 6)
      .on('mousemove', showTooltip)
      .on('mouseleave', hideTooltip);
  }

  if (chartType === 'line') {
    const lineRows = isLinearX
      ? [...preparedRows].sort((first, second) => Number(first[xField]) - Number(second[xField]))
      : preparedRows;

    const line = d3.line()
      .x(getXPosition)
      .y((serial) => yScale(Number(serial[yField])));

    chart.append('path')
      .datum(lineRows)
      .attr('class', 'chart-line')
      .attr('d', line);

    chart.selectAll('.chart-point')
      .data(lineRows)
      .join('circle')
      .attr('class', 'chart-point')
      .attr('cx', getXPosition)
      .attr('cy', (serial) => yScale(Number(serial[yField])))
      .attr('r', 5)
      .on('mousemove', showTooltip)
      .on('mouseleave', hideTooltip);
  }
}

function setupVisualizationControls() {
  const chartElement = document.getElementById('serials-chart');

  if (!chartElement) {
    return;
  }

  fillChartFieldSelects();

  [
    document.getElementById('chart-x-field'),
    document.getElementById('chart-y-field'),
    document.getElementById('chart-type'),
  ]
    .filter(Boolean)
    .forEach((control) => {
      control.addEventListener('change', () => renderVisualization(visibleSerials));
    });

  document.getElementById('chart-build-button')?.addEventListener('click', () => {
    renderVisualization(visibleSerials);
  });
}

function refreshTable() {
  const filters = getFilterValues();
  const filteredRows = applyFilters(serials, filters);
  const sortedRows = applySorting(filteredRows, getSortLevels());

  visibleSerials = sortedRows;
  renderTable(sortedRows);
  renderVisualization(sortedRows);
}

document.addEventListener('DOMContentLoaded', () => {
  const table = document.getElementById('serials-table');

  if (!table) {
    return;
  }

  const filterInputs = [
    document.getElementById('filter-name'),
    document.getElementById('filter-genre'),
    document.getElementById('filter-country'),
    document.getElementById('filter-status'),
    document.getElementById('filter-seasons-min'),
    document.getElementById('filter-seasons-max'),
    document.getElementById('filter-rating-min'),
    document.getElementById('filter-rating-max'),
  ].filter(Boolean);

  const sortSelects = Array.from(document.querySelectorAll('.js-sort-field'));
  const sortButton = document.getElementById('sort-button');

  updateSortSelects();
  setupVisualizationControls();
  refreshTable();

  filterInputs.forEach((input) => {
    input.addEventListener('input', refreshTable);
  });

  sortSelects.forEach((select) => {
    select.addEventListener('change', () => {
      updateSortSelects();
    });
  });

  if (sortButton) {
    sortButton.addEventListener('click', refreshTable);
  }
});
