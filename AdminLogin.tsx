/* BillWise GST Invoice System Styles */
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    /* Core Colors - Teal/Blue Professional Theme */
    --background: 210 20% 98%;
    --foreground: 210 40% 12%;
    
    --card: 0 0% 100%;
    --card-foreground: 210 40% 12%;
    
    --popover: 0 0% 100%;
    --popover-foreground: 210 40% 12%;
    
    --primary: 175 60% 35%;
    --primary-foreground: 0 0% 100%;
    
    --secondary: 210 15% 93%;
    --secondary-foreground: 210 40% 20%;
    
    --muted: 210 15% 95%;
    --muted-foreground: 210 15% 45%;
    
    --accent: 35 95% 55%;
    --accent-foreground: 35 95% 15%;
    
    --destructive: 0 72% 51%;
    --destructive-foreground: 0 0% 100%;
    
    --success: 142 70% 40%;
    --success-foreground: 0 0% 100%;
    
    --warning: 38 92% 50%;
    --warning-foreground: 38 92% 10%;
    
    --info: 199 89% 48%;
    --info-foreground: 0 0% 100%;
    
    --border: 210 20% 88%;
    --input: 210 20% 88%;
    --ring: 175 60% 35%;
    
    --radius: 0.625rem;
    
    /* Chart Colors */
    --chart-1: 175 60% 35%;
    --chart-2: 35 95% 55%;
    --chart-3: 142 70% 40%;
    --chart-4: 199 89% 48%;
    --chart-5: 280 65% 55%;
    
    --sidebar-background: 0 0% 98%;
    --sidebar-foreground: 240 5.3% 26.1%;
    --sidebar-primary: 175 60% 35%;
    --sidebar-primary-foreground: 0 0% 100%;
    --sidebar-accent: 175 60% 95%;
    --sidebar-accent-foreground: 175 60% 25%;
    --sidebar-border: 210 20% 90%;
    --sidebar-ring: 175 60% 35%;
  }

  .dark {
    --background: 210 25% 8%;
    --foreground: 210 20% 95%;
    
    --card: 210 25% 12%;
    --card-foreground: 210 20% 95%;
    
    --popover: 210 25% 12%;
    --popover-foreground: 210 20% 95%;
    
    --primary: 175 55% 45%;
    --primary-foreground: 210 25% 8%;
    
    --secondary: 210 20% 18%;
    --secondary-foreground: 210 20% 85%;
    
    --muted: 210 20% 15%;
    --muted-foreground: 210 15% 55%;
    
    --accent: 35 90% 50%;
    --accent-foreground: 35 90% 95%;
    
    --destructive: 0 65% 55%;
    --destructive-foreground: 0 0% 100%;
    
    --success: 142 65% 45%;
    --success-foreground: 0 0% 100%;
    
    --warning: 38 88% 55%;
    --warning-foreground: 38 88% 10%;
    
    --info: 199 85% 55%;
    --info-foreground: 0 0% 100%;
    
    --border: 210 20% 20%;
    --input: 210 20% 20%;
    --ring: 175 55% 45%;
    
    --chart-1: 175 55% 45%;
    --chart-2: 35 90% 50%;
    --chart-3: 142 65% 45%;
    --chart-4: 199 85% 55%;
    --chart-5: 280 60% 60%;
    
    --sidebar-background: 210 25% 10%;
    --sidebar-foreground: 210 20% 85%;
    --sidebar-primary: 175 55% 45%;
    --sidebar-primary-foreground: 210 25% 8%;
    --sidebar-accent: 175 50% 15%;
    --sidebar-accent-foreground: 175 55% 75%;
    --sidebar-border: 210 20% 18%;
  }
}

@layer base {
  * {
    @apply border-border;
  }
  
  body {
    @apply bg-background text-foreground antialiased;
    font-family: 'Inter', system-ui, sans-serif;
  }
  
  h1, h2, h3, h4, h5, h6 {
    @apply font-semibold tracking-tight;
  }
}

@layer components {
  .glass-card {
    @apply bg-card/80 backdrop-blur-sm border border-border/50;
  }
  
  .stat-card {
    @apply bg-card rounded-xl p-5 border border-border/50 transition-all duration-300;
    box-shadow: 0 4px 6px -1px hsl(210 20% 12% / 0.08), 0 2px 4px -2px hsl(210 20% 12% / 0.05);
  }
  
  .stat-card:hover {
    box-shadow: 0 10px 15px -3px hsl(210 20% 12% / 0.1), 0 4px 6px -4px hsl(210 20% 12% / 0.05);
    transform: translateY(-2px);
  }
  
  .data-table {
    @apply w-full text-sm;
  }
  
  .data-table th {
    @apply text-left font-medium text-muted-foreground py-3 px-4 bg-muted/50 first:rounded-tl-lg last:rounded-tr-lg;
  }
  
  .data-table td {
    @apply py-3 px-4 border-b border-border/50;
  }
  
  .data-table tr:last-child td {
    @apply border-b-0;
  }
  
  .data-table tbody tr {
    @apply transition-colors hover:bg-muted/30;
  }
  
  .sidebar-link {
    @apply flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground transition-all duration-200;
  }
  
  .sidebar-link:hover {
    @apply bg-sidebar-accent text-sidebar-accent-foreground;
  }
  
  .sidebar-link.active {
    @apply bg-primary text-primary-foreground font-medium;
  }
  
  .input-label {
    @apply text-sm font-medium text-foreground mb-1.5 block;
  }
  
  .form-input {
    @apply w-full px-3 py-2.5 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-all;
  }
  
  .badge-success {
    @apply inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-success/10 text-success;
  }
  
  .badge-warning {
    @apply inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-warning/10 text-warning;
  }
  
  .badge-destructive {
    @apply inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-destructive/10 text-destructive;
  }
  
  .badge-info {
    @apply inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-info/10 text-info;
  }
  
  .metric-value {
    @apply text-2xl font-bold text-foreground;
  }
  
  .metric-label {
    @apply text-sm text-muted-foreground;
  }
  
  /* Invoice Styles */
  .invoice-container {
    @apply bg-card p-8 rounded-xl border border-border max-w-4xl mx-auto;
  }
  
  .invoice-header {
    @apply border-b border-border pb-6 mb-6;
  }
  
  .invoice-table th {
    @apply bg-primary/5 text-foreground font-semibold py-3 px-4 text-left;
  }
  
  .invoice-table td {
    @apply py-3 px-4 border-b border-border/30;
  }
  
  .invoice-total-row {
    @apply font-semibold bg-muted/50;
  }
  
  /* Print Styles */
  @media print {
    .no-print,
    .print\\:hidden {
      display: none !important;
    }
    
    .print\\:block {
      display: block !important;
    }
    
    .invoice-container {
      box-shadow: none;
      border: none;
    }
    
    body {
      print-color-adjust: exact;
      -webkit-print-color-adjust: exact;
      background: white !important;
    }
    
    .printable-invoice {
      margin: 0;
      padding: 10mm;
      width: 210mm;
      min-height: 297mm;
    }
    
    @page {
      size: A4;
      margin: 0;
    }
  }
  
  /* Scrollbar */
  .custom-scrollbar::-webkit-scrollbar {
    width: 6px;
    height: 6px;
  }
  
  .custom-scrollbar::-webkit-scrollbar-track {
    @apply bg-muted/30 rounded-full;
  }
  
  .custom-scrollbar::-webkit-scrollbar-thumb {
    @apply bg-border rounded-full hover:bg-muted-foreground/30;
  }
}

@layer utilities {
  .text-gradient-primary {
    background: linear-gradient(135deg, hsl(175 60% 35%) 0%, hsl(190 65% 30%) 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  
  .bg-gradient-primary {
    background: linear-gradient(135deg, hsl(175 60% 35%) 0%, hsl(190 65% 30%) 100%);
  }
  
  .bg-gradient-accent {
    background: linear-gradient(135deg, hsl(35 95% 55%) 0%, hsl(25 95% 50%) 100%);
  }
  
  .bg-gradient-hero {
    background: linear-gradient(135deg, hsl(175 60% 25%) 0%, hsl(190 70% 20%) 100%);
  }
  
  .shadow-glow {
    box-shadow: 0 0 20px hsl(175 60% 35% / 0.25);
  }
  
  .shadow-accent {
    box-shadow: 0 4px 14px hsl(35 95% 55% / 0.3);
  }
  
  .animate-fade-in {
    animation: fadeIn 0.3s ease-out;
  }
  
  .animate-slide-up {
    animation: slideUp 0.4s ease-out;
  }
  
  .animate-slide-in-right {
    animation: slideInRight 0.3s ease-out;
  }
  
  .animate-scale-in {
    animation: scaleIn 0.2s ease-out;
  }
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes slideUp {
  from { 
    opacity: 0;
    transform: translateY(10px);
  }
  to { 
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slideInRight {
  from { 
    opacity: 0;
    transform: translateX(20px);
  }
  to { 
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes scaleIn {
  from { 
    opacity: 0;
    transform: scale(0.95);
  }
  to { 
    opacity: 1;
    transform: scale(1);
  }
}
