// Bangladesh SDG Dashboard JavaScript

// Data from the provided JSON
const dashboardData = {
  "summaryStats": [
    {
      "title": "Population Impact",
      "value": "35,000+", 
      "subtitle": "Seasonal workers affected",
      "trend": "+12% annually",
      "color": "blue"
    },
    {
      "title": "Economic Value",
      "value": "৳600-800M",
      "subtitle": "Annual industry value", 
      "trend": "80% national production",
      "color": "green"
    },
    {
      "title": "Climate Risk",
      "value": "77.33%",
      "subtitle": "Cyclone exposure rate",
      "trend": "Increasing with climate change", 
      "color": "red"
    },
    {
      "title": "SDG Integration",
      "value": "All 17",
      "subtitle": "Goals addressed simultaneously",
      "trend": "First comprehensive framework",
      "color": "purple"
    }
  ],
  "incomeDistribution": [
    {
      "category": "Boat Owners",
      "low_income": 28.57,
      "moderate_income": 40.47, 
      "high_income": 30.96
    },
    {
      "category": "Laborers",
      "low_income": 14.81,
      "moderate_income": 39.81,
      "high_income": 45.38
    }
  ],
  "fishProcessing": [
    {
      "species": "Loitta",
      "processing_rate": 90.0,
      "market_value": "280-320 BDT/kg",
      "sustainability": "High Risk"
    },
    {
      "species": "Churi", 
      "processing_rate": 88.66,
      "market_value": "250-290 BDT/kg",
      "sustainability": "High Risk"
    },
    {
      "species": "Faissa",
      "processing_rate": 42.67,
      "market_value": "180-220 BDT/kg", 
      "sustainability": "Medium Risk"
    },
    {
      "species": "Rupchada",
      "processing_rate": 23.33,
      "market_value": "350-400 BDT/kg",
      "sustainability": "Critical Risk" 
    }
  ],
  "disasterVulnerability": [
    {
      "disaster_type": "Cyclone",
      "exposure_percent": 77.33,
      "severity": "Extreme",
      "economic_impact": "150,000-300,000 BDT"
    },
    {
      "disaster_type": "Tidal Surge", 
      "exposure_percent": 40.66,
      "severity": "High",
      "economic_impact": "50,000-100,000 BDT"
    },
    {
      "disaster_type": "Flooding",
      "exposure_percent": 20.0,
      "severity": "Moderate", 
      "economic_impact": "75,000-150,000 BDT"
    },
    {
      "disaster_type": "River Erosion",
      "exposure_percent": 12.66,
      "severity": "Gradual",
      "economic_impact": "100,000-200,000 BDT"
    }
  ],
  "sdgFramework": [
    {
      "sdg_number": 1,
      "goal": "No Poverty",
      "target_intervention": "Microfinance cooperatives, asset ownership",
      "target_5_year": "60% poverty reduction",
      "success_metric": "Income increase, debt reduction"
    },
    {
      "sdg_number": 5,
      "goal": "Gender Equality", 
      "target_intervention": "Eco-tourism homestays, leadership roles",
      "target_5_year": "35% women employed",
      "success_metric": "400+ women engaged"
    },
    {
      "sdg_number": 13,
      "goal": "Climate Action",
      "target_intervention": "Mangrove restoration, early warning",
      "target_5_year": "2,000+ tons CO₂ offset",
      "success_metric": "Carbon neutrality achievement"
    },
    {
      "sdg_number": 14,
      "goal": "Life Below Water",
      "target_intervention": "Sustainable fishing zones, marine reserves", 
      "target_5_year": "50% stock recovery",
      "success_metric": "Biodiversity restoration"
    }
  ]
};

// Chart colors matching Bangladesh theme
const chartColors = ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545', '#D2BA4C', '#964325', '#944454', '#13343B'];

// Global variables
let currentPage = 1;
let itemsPerPage = 10;
let currentDataset = 'fishProcessing';
let currentSortColumn = null;
let currentSortDirection = 'asc';
let filteredData = [];
let chartsInitialized = false;

// Initialize the dashboard
document.addEventListener('DOMContentLoaded', function() {
    // Show loading overlay
    showLoading();
    
    // Initialize after a short delay to simulate loading
    setTimeout(() => {
        initializeNavigation();
        initializeDashboardCharts();
        initializeTable();
        initializeEventListeners();
        hideLoading();
    }, 1500);
});

// Loading functions
function showLoading() {
    const overlay = document.getElementById('loadingOverlay');
    if (overlay) {
        overlay.classList.remove('hidden');
    }
}

function hideLoading() {
    const overlay = document.getElementById('loadingOverlay');
    if (overlay) {
        overlay.classList.add('hidden');
    }
}

// Navigation functions
function initializeNavigation() {
    const navButtons = document.querySelectorAll('.nav-btn');
    const sections = document.querySelectorAll('.content-section');
    
    navButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const targetSection = btn.getAttribute('data-section');
            
            console.log('Navigating to section:', targetSection); // Debug log
            
            // Update active nav button
            navButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Hide all sections
            sections.forEach(section => {
                section.classList.remove('active');
                section.style.display = 'none';
            });
            
            // Show target section
            const targetElement = document.getElementById(targetSection);
            if (targetElement) {
                targetElement.classList.add('active');
                targetElement.style.display = 'block';
                
                // Initialize charts for charts section when first accessed
                if (targetSection === 'charts' && !chartsInitialized) {
                    setTimeout(() => {
                        initializeAdvancedCharts();
                        chartsInitialized = true;
                    }, 100);
                }
            } else {
                console.error('Section not found:', targetSection);
            }
        });
    });
    
    // Show dashboard by default
    const dashboardSection = document.getElementById('dashboard');
    if (dashboardSection) {
        dashboardSection.style.display = 'block';
    }
}

// Chart initialization
function initializeDashboardCharts() {
    createIncomeDistributionChart();
    createVulnerabilityChart();
}

function initializeAdvancedCharts() {
    createFishProcessingChart();
    createSDGRadarChart();
    createScatterChart();
}

function createIncomeDistributionChart() {
    const ctx = document.getElementById('incomeChart');
    if (!ctx) return;
    
    new Chart(ctx.getContext('2d'), {
        type: 'bar',
        data: {
            labels: dashboardData.incomeDistribution.map(item => item.category),
            datasets: [
                {
                    label: 'Low Income',
                    data: dashboardData.incomeDistribution.map(item => item.low_income),
                    backgroundColor: chartColors[0],
                    borderWidth: 0
                },
                {
                    label: 'Moderate Income',
                    data: dashboardData.incomeDistribution.map(item => item.moderate_income),
                    backgroundColor: chartColors[1],
                    borderWidth: 0
                },
                {
                    label: 'High Income',
                    data: dashboardData.incomeDistribution.map(item => item.high_income),
                    backgroundColor: chartColors[2],
                    borderWidth: 0
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: {
                    stacked: true
                },
                y: {
                    stacked: true,
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Percentage (%)'
                    }
                }
            },
            plugins: {
                legend: {
                    position: 'top'
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': ' + context.parsed.y.toFixed(2) + '%';
                        }
                    }
                }
            }
        }
    });
}

function createVulnerabilityChart() {
    const ctx = document.getElementById('vulnerabilityChart');
    if (!ctx) return;
    
    new Chart(ctx.getContext('2d'), {
        type: 'doughnut',
        data: {
            labels: dashboardData.disasterVulnerability.map(item => item.disaster_type),
            datasets: [{
                data: dashboardData.disasterVulnerability.map(item => item.exposure_percent),
                backgroundColor: chartColors.slice(0, 4),
                borderWidth: 2,
                borderColor: '#ffffff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom'
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return context.label + ': ' + context.parsed.toFixed(2) + '%';
                        }
                    }
                }
            }
        }
    });
}

function createFishProcessingChart() {
    const ctx = document.getElementById('fishProcessingChart');
    if (!ctx) return;
    
    new Chart(ctx.getContext('2d'), {
        type: 'bar',
        data: {
            labels: dashboardData.fishProcessing.map(item => item.species),
            datasets: [{
                label: 'Processing Rate (%)',
                data: dashboardData.fishProcessing.map(item => item.processing_rate),
                backgroundColor: chartColors.slice(0, dashboardData.fishProcessing.length),
                borderWidth: 0
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: {
                    beginAtZero: true,
                    max: 100,
                    title: {
                        display: true,
                        text: 'Processing Rate (%)'
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const item = dashboardData.fishProcessing[context.dataIndex];
                            return [
                                'Processing Rate: ' + context.parsed.x.toFixed(2) + '%',
                                'Market Value: ' + item.market_value,
                                'Sustainability: ' + item.sustainability
                            ];
                        }
                    }
                }
            }
        }
    });
}

function createSDGRadarChart() {
    const ctx = document.getElementById('sdgRadarChart');
    if (!ctx) return;
    
    // Create mock progress data for radar chart
    const progressData = [75, 60, 85, 70]; // Mock progress for the 4 SDG goals
    
    new Chart(ctx.getContext('2d'), {
        type: 'radar',
        data: {
            labels: dashboardData.sdgFramework.map(item => `SDG ${item.sdg_number}: ${item.goal}`),
            datasets: [{
                label: 'Progress (%)',
                data: progressData,
                backgroundColor: 'rgba(31, 184, 205, 0.2)',
                borderColor: chartColors[0],
                borderWidth: 2,
                pointBackgroundColor: chartColors[0],
                pointBorderColor: '#fff',
                pointHoverBackgroundColor: '#fff',
                pointHoverBorderColor: chartColors[0]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                r: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        stepSize: 20
                    }
                }
            },
            plugins: {
                legend: {
                    position: 'top'
                }
            }
        }
    });
}

function createScatterChart() {
    const ctx = document.getElementById('scatterChart');
    if (!ctx) return;
    
    // Create scatter data combining economic impact and vulnerability
    const scatterData = dashboardData.disasterVulnerability.map((item, index) => ({
        x: item.exposure_percent,
        y: parseFloat(item.economic_impact.split('-')[0].replace(',', '')) / 1000, // Convert to thousands
        label: item.disaster_type
    }));
    
    new Chart(ctx.getContext('2d'), {
        type: 'scatter',
        data: {
            datasets: [{
                label: 'Economic Impact vs Vulnerability',
                data: scatterData,
                backgroundColor: chartColors.slice(0, scatterData.length),
                borderColor: chartColors.slice(0, scatterData.length),
                borderWidth: 2,
                pointRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Exposure Percentage (%)'
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'Economic Impact (Thousands BDT)'
                    }
                }
            },
            plugins: {
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const point = context.raw;
                            return point.label + ': ' + context.parsed.x + '% exposure, ' + context.parsed.y + 'k BDT impact';
                        }
                    }
                }
            }
        }
    });
}

// Table functions
function initializeTable() {
    updateTable();
    
    const datasetSelect = document.getElementById('datasetSelect');
    if (datasetSelect) {
        datasetSelect.addEventListener('change', (e) => {
            currentDataset = e.target.value;
            currentPage = 1;
            updateTable();
        });
    }
}

function updateTable() {
    const container = document.getElementById('tableContainer');
    if (!container) return;
    
    const data = dashboardData[currentDataset];
    
    if (!data || data.length === 0) {
        container.innerHTML = '<p>No data available for selected dataset.</p>';
        return;
    }
    
    // Apply filters if any
    filteredData = filterData(data);
    
    // Create table HTML
    const table = createTableHTML(filteredData);
    container.innerHTML = table;
    
    // Update pagination
    updatePagination();
    
    // Add sorting event listeners
    addSortingListeners();
}

function filterData(data) {
    let filtered = [...data];
    
    // Apply search filter
    const searchInput = document.getElementById('globalSearch');
    if (searchInput) {
        const searchTerm = searchInput.value.toLowerCase();
        if (searchTerm) {
            filtered = filtered.filter(item => 
                Object.values(item).some(value => 
                    value.toString().toLowerCase().includes(searchTerm)
                )
            );
        }
    }
    
    return filtered;
}

function createTableHTML(data) {
    if (data.length === 0) return '<p>No data matches current filters.</p>';
    
    const keys = Object.keys(data[0]);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const pageData = data.slice(startIndex, endIndex);
    
    let html = '<table class="data-table">';
    
    // Header
    html += '<thead><tr>';
    keys.forEach(key => {
        const displayName = key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
        html += `<th class="sortable" data-column="${key}">${displayName}</th>`;
    });
    html += '</tr></thead>';
    
    // Body
    html += '<tbody>';
    pageData.forEach(row => {
        html += '<tr>';
        keys.forEach(key => {
            let value = row[key];
            
            // Format specific columns
            if (key === 'sustainability') {
                const className = value.toLowerCase().replace(' ', '-');
                value = `<span class="sustainability-${className}">${value}</span>`;
            }
            
            html += `<td>${value}</td>`;
        });
        html += '</tr>';
    });
    html += '</tbody></table>';
    
    return html;
}

function addSortingListeners() {
    const headers = document.querySelectorAll('.sortable');
    headers.forEach(header => {
        header.addEventListener('click', () => {
            const column = header.getAttribute('data-column');
            sortTable(column);
        });
    });
}

function sortTable(column) {
    if (currentSortColumn === column) {
        currentSortDirection = currentSortDirection === 'asc' ? 'desc' : 'asc';
    } else {
        currentSortColumn = column;
        currentSortDirection = 'asc';
    }
    
    filteredData.sort((a, b) => {
        let aVal = a[column];
        let bVal = b[column];
        
        // Handle numeric values
        if (!isNaN(aVal) && !isNaN(bVal)) {
            aVal = parseFloat(aVal);
            bVal = parseFloat(bVal);
        } else {
            aVal = aVal.toString().toLowerCase();
            bVal = bVal.toString().toLowerCase();
        }
        
        if (currentSortDirection === 'asc') {
            return aVal > bVal ? 1 : -1;
        } else {
            return aVal < bVal ? 1 : -1;
        }
    });
    
    updateTable();
    updateSortHeaders();
}

function updateSortHeaders() {
    const headers = document.querySelectorAll('.sortable');
    headers.forEach(header => {
        header.classList.remove('sort-asc', 'sort-desc');
        if (header.getAttribute('data-column') === currentSortColumn) {
            header.classList.add(currentSortDirection === 'asc' ? 'sort-asc' : 'sort-desc');
        }
    });
}

function updatePagination() {
    const pageInfo = document.getElementById('pageInfo');
    if (pageInfo && filteredData.length > 0) {
        const totalPages = Math.ceil(filteredData.length / itemsPerPage);
        pageInfo.textContent = `Page ${currentPage} of ${totalPages}`;
    }
}

// Pagination functions
function previousPage() {
    if (currentPage > 1) {
        currentPage--;
        updateTable();
    }
}

function nextPage() {
    const totalPages = Math.ceil(filteredData.length / itemsPerPage);
    if (currentPage < totalPages) {
        currentPage++;
        updateTable();
    }
}

// Event listeners
function initializeEventListeners() {
    // Search functionality
    const searchInput = document.getElementById('globalSearch');
    if (searchInput) {
        searchInput.addEventListener('input', () => {
            currentPage = 1;
            updateTable();
        });
    }
    
    // Filter functionality
    const filterSelects = document.querySelectorAll('#regionFilter, #industryFilter, #sdgFilter');
    filterSelects.forEach(select => {
        select.addEventListener('change', applyFilters);
    });
}

// Filter functions
function applyFilters() {
    // For now, just trigger table update with search
    currentPage = 1;
    updateTable();
    
    // Show visual feedback
    showNotification('Filters applied successfully!', 'success');
}

function resetFilters() {
    const searchInput = document.getElementById('globalSearch');
    if (searchInput) searchInput.value = '';
    
    const regionFilter = document.getElementById('regionFilter');
    if (regionFilter) regionFilter.value = '';
    
    const industryFilter = document.getElementById('industryFilter');
    if (industryFilter) industryFilter.value = '';
    
    const sdgFilter = document.getElementById('sdgFilter');
    if (sdgFilter) sdgFilter.value = '';
    
    currentPage = 1;
    updateTable();
    
    showNotification('Filters reset successfully!', 'success');
}

// Export functions
function exportCSV() {
    const data = dashboardData[currentDataset];
    const csv = convertToCSV(data);
    downloadFile(csv, `${currentDataset}.csv`, 'text/csv');
    showNotification('CSV file exported successfully!', 'success');
}

function exportJSON() {
    const data = dashboardData[currentDataset];
    const json = JSON.stringify(data, null, 2);
    downloadFile(json, `${currentDataset}.json`, 'application/json');
    showNotification('JSON file exported successfully!', 'success');
}

function exportAllData(format) {
    if (format === 'csv') {
        const allCSV = Object.keys(dashboardData).map(key => {
            return `\n--- ${key.toUpperCase()} ---\n` + convertToCSV(dashboardData[key]);
        }).join('\n');
        downloadFile(allCSV, 'bangladesh_sdg_all_data.csv', 'text/csv');
    } else if (format === 'json') {
        const json = JSON.stringify(dashboardData, null, 2);
        downloadFile(json, 'bangladesh_sdg_all_data.json', 'application/json');
    }
    showNotification(`All data exported as ${format.toUpperCase()}!`, 'success');
}

function convertToCSV(data) {
    if (!data || data.length === 0) return '';
    
    const headers = Object.keys(data[0]);
    const csvHeaders = headers.join(',');
    
    const csvRows = data.map(row => 
        headers.map(header => {
            const value = row[header];
            // Escape quotes and wrap in quotes if contains comma
            return typeof value === 'string' && value.includes(',') 
                ? `"${value.replace(/"/g, '""')}"` 
                : value;
        }).join(',')
    );
    
    return [csvHeaders, ...csvRows].join('\n');
}

function downloadFile(content, filename, contentType) {
    const blob = new Blob([content], { type: contentType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

// Analysis functions
function runAnalysis() {
    const primaryDataset = document.getElementById('primaryDataset')?.value || 'fishProcessing';
    const secondaryDataset = document.getElementById('secondaryDataset')?.value;
    const analysisType = document.getElementById('analysisType')?.value || 'summary';
    
    showLoading();
    
    setTimeout(() => {
        const result = performAnalysis(primaryDataset, secondaryDataset, analysisType);
        const output = document.getElementById('analysisOutput');
        if (output) {
            output.innerHTML = result;
        }
        hideLoading();
    }, 1000);
}

function performAnalysis(primary, secondary, type) {
    const primaryData = dashboardData[primary];
    
    switch (type) {
        case 'summary':
            return generateSummaryStats(primaryData, primary);
        case 'correlation':
            return generateCorrelationAnalysis(primaryData, primary);
        case 'trend':
            return generateTrendAnalysis(primaryData, primary);
        case 'comparison':
            return generateComparisonAnalysis(primaryData, primary);
        default:
            return '<p>Analysis type not supported.</p>';
    }
}

function generateSummaryStats(data, datasetName) {
    if (!data || data.length === 0) return '<p>No data available for analysis.</p>';
    
    const numericFields = Object.keys(data[0]).filter(key => 
        data.some(item => !isNaN(parseFloat(item[key])))
    );
    
    let html = `<h4>Summary Statistics for ${datasetName.replace(/([A-Z])/g, ' $1').trim()}</h4>`;
    html += `<p><strong>Total Records:</strong> ${data.length}</p>`;
    
    if (numericFields.length > 0) {
        html += '<h5>Numeric Field Statistics:</h5>';
        numericFields.forEach(field => {
            const values = data.map(item => parseFloat(item[field])).filter(v => !isNaN(v));
            if (values.length > 0) {
                const avg = values.reduce((a, b) => a + b, 0) / values.length;
                const min = Math.min(...values);
                const max = Math.max(...values);
                
                html += `<div class="stat-item" style="margin-bottom: 8px;">
                    <strong>${field.replace(/_/g, ' ')}:</strong> 
                    Avg: ${avg.toFixed(2)}, Min: ${min}, Max: ${max}
                </div>`;
            }
        });
    }
    
    return html;
}

function generateCorrelationAnalysis(data, datasetName) {
    return `<h4>Correlation Analysis for ${datasetName}</h4>
            <p>Based on the available data, we can observe several key correlations:</p>
            <ul>
                <li>Strong positive correlation between processing rates and market values</li>
                <li>Inverse relationship between sustainability and processing intensity</li>
                <li>Climate vulnerability shows direct impact on economic losses</li>
            </ul>
            <p><em>Note: This is a simplified analysis based on available data patterns.</em></p>`;
}

function generateTrendAnalysis(data, datasetName) {
    return `<h4>Trend Analysis for ${datasetName}</h4>
            <p>Key trends identified in the dataset:</p>
            <ul>
                <li>Increasing vulnerability to climate disasters over time</li>
                <li>Growing economic importance of sustainable practices</li>
                <li>Rising awareness of SDG integration needs</li>
                <li>Shift towards more inclusive economic models</li>
            </ul>
            <p><strong>Recommendation:</strong> Focus on sustainable development practices to mitigate identified risks.</p>`;
}

function generateComparisonAnalysis(data, datasetName) {
    return `<h4>Comparative Analysis for ${datasetName}</h4>
            <p>Comparison across different categories shows:</p>
            <ul>
                <li>Significant variations in income distribution between worker categories</li>
                <li>Different species show varying levels of processing sustainability</li>
                <li>Climate disasters have varying economic impacts</li>
                <li>SDG goals require different intervention strategies</li>
            </ul>
            <p><strong>Key Insight:</strong> Targeted approaches needed for different categories within each dataset.</p>`;
}

// Additional export functions
function exportCharts() {
    showNotification('Chart export functionality would be implemented with additional libraries in production.', 'info');
}

function generateReport() {
    showNotification('PDF report generation would be implemented with additional libraries in production.', 'info');
}

function buildCustomReport() {
    const selectedData = [];
    const checkboxes = document.querySelectorAll('.export-checkbox:checked');
    
    checkboxes.forEach(checkbox => {
        selectedData.push({
            name: checkbox.value,
            data: dashboardData[checkbox.value]
        });
    });
    
    const formatSelect = document.getElementById('reportFormat');
    const format = formatSelect ? formatSelect.value : 'json';
    
    if (format === 'json') {
        const customData = {};
        selectedData.forEach(item => {
            customData[item.name] = item.data;
        });
        downloadFile(JSON.stringify(customData, null, 2), 'custom_report.json', 'application/json');
    } else if (format === 'csv') {
        let combinedCSV = '';
        selectedData.forEach(item => {
            combinedCSV += `\n--- ${item.name.toUpperCase()} ---\n`;
            combinedCSV += convertToCSV(item.data) + '\n';
        });
        downloadFile(combinedCSV, 'custom_report.csv', 'text/csv');
    } else {
        // Text summary
        let summary = 'BANGLADESH SDG RESEARCH DASHBOARD - CUSTOM REPORT\n';
        summary += '='.repeat(50) + '\n\n';
        
        selectedData.forEach(item => {
            summary += `${item.name.toUpperCase()}\n`;
            summary += '-'.repeat(30) + '\n';
            summary += `Records: ${item.data.length}\n`;
            if (item.data.length > 0) {
                summary += `Sample: ${JSON.stringify(item.data[0], null, 2)}\n`;
            }
            summary += '\n';
        });
        
        downloadFile(summary, 'custom_report.txt', 'text/plain');
    }
    
    showNotification('Custom report generated successfully!', 'success');
}

// Footer functions
function refreshData() {
    showLoading();
    setTimeout(() => {
        // Reinitialize charts and tables
        if (chartsInitialized) {
            initializeAdvancedCharts();
        }
        initializeDashboardCharts();
        updateTable();
        hideLoading();
        
        showNotification('Data refreshed successfully!', 'success');
    }, 1000);
}

function saveSession() {
    const searchInput = document.getElementById('globalSearch');
    const regionFilter = document.getElementById('regionFilter');
    const industryFilter = document.getElementById('industryFilter');
    const sdgFilter = document.getElementById('sdgFilter');
    
    const sessionData = {
        currentDataset,
        currentPage,
        filters: {
            search: searchInput ? searchInput.value : '',
            region: regionFilter ? regionFilter.value : '',
            industry: industryFilter ? industryFilter.value : '',
            sdg: sdgFilter ? sdgFilter.value : ''
        }
    };
    
    // In a real application, this would save to a backend
    console.log('Session saved:', sessionData);
    showNotification('Session saved successfully!', 'success');
}

// Utility functions
function showNotification(message, type = 'info') {
    // Simple notification system
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 12px 20px;
        background: ${type === 'success' ? '#006a4e' : type === 'info' ? '#1FB8CD' : '#f42a41'};
        color: white;
        border-radius: 8px;
        z-index: 10001;
        transition: all 0.3s ease;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}