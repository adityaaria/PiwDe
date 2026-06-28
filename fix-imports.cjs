const fs = require('fs');
const path = require('path');

const mappings = {
  '/primitives/': '/atoms/',
  '/forms/Input': '/atoms/Input',
  '/forms/Checkbox': '/atoms/Checkbox',
  '/forms/Radio': '/atoms/Radio',
  '/forms/Toggle': '/atoms/Toggle',
  '/forms/Textarea': '/atoms/Textarea',
  '/forms/FormGroup': '/molecules/FormGroup',
  '/forms/Select': '/molecules/Select',
  '/forms/DatePicker': '/molecules/DatePicker',
  '/feedback/ProgressBar': '/molecules/ProgressBar',
  '/feedback/Toast': '/molecules/Toast',
  '/feedback/Alert': '/molecules/Alert',
  '/feedback/Tooltip': '/molecules/Tooltip',
  '/feedback/SkeletonLoader': '/molecules/SkeletonLoader',
  '/navigation/Breadcrumb': '/molecules/Breadcrumb',
  '/navigation/Pagination': '/molecules/Pagination',
  '/navigation/Tabs': '/molecules/Tabs',
  '/navigation/Sidebar': '/organisms/Sidebar',
  '/navigation/DropdownMenu': '/organisms/DropdownMenu',
  '/navigation/DataTable': '/organisms/DataTable',
  '/navigation/Navbar': '/organisms/Navbar',
  '/layout/Modal': '/organisms/Modal',
  '/layout/Drawer': '/organisms/Drawer',
  '/layout/Card': '/organisms/Card',
  '/layout/PageHeader': '/organisms/PageHeader',
  '/layout/Section': '/organisms/Section',
  '/data-display/KanbanCard': '/organisms/KanbanCard',
  '/data-display/KanbanColumn': '/organisms/KanbanColumn',
  '/data-display/StatCard': '/organisms/StatCard',
  '/data-display/EmptyState': '/organisms/EmptyState',
  '/data-display/DataGrid': '/organisms/DataGrid',
  '/data-display/Chart': '/organisms/Chart',
  '/data-display/KPICard': '/organisms/KPICard',
  '/data-display/Table': '/organisms/Table',
};

// Also replace Story titles
const storyMappings = {
  'title="Primitives/': 'title="Atoms/',
  'title="Forms/': 'title="Atoms/',
  'title="Feedback/': 'title="Molecules/',
  'title="Navigation/': 'title="Organisms/',
  'title="Layout/': 'title="Organisms/',
  'title="Data Display/': 'title="Organisms/',
};
// Refine story mappings because Forms is split between Atoms and Molecules.
const preciseStoryMappings = {
  'title="Primitives': 'title="Atoms',
  'title="Forms/Input"': 'title="Atoms/Input"',
  'title="Forms/Checkbox"': 'title="Atoms/Checkbox"',
  'title="Forms/Radio"': 'title="Atoms/Radio"',
  'title="Forms/Toggle"': 'title="Atoms/Toggle"',
  'title="Forms/Textarea"': 'title="Atoms/Textarea"',
  'title="Forms/FormGroup"': 'title="Molecules/FormGroup"',
  'title="Forms/Select"': 'title="Molecules/Select"',
  'title="Forms/DatePicker"': 'title="Molecules/DatePicker"',
  'title="Feedback/ProgressBar"': 'title="Molecules/ProgressBar"',
  'title="Feedback/Toast"': 'title="Molecules/Toast"',
  'title="Feedback/Alert"': 'title="Molecules/Alert"',
  'title="Feedback/Tooltip"': 'title="Molecules/Tooltip"',
  'title="Feedback/Skeleton Loader"': 'title="Molecules/Skeleton Loader"',
  'title="Navigation/Breadcrumb"': 'title="Molecules/Breadcrumb"',
  'title="Navigation/Pagination"': 'title="Molecules/Pagination"',
  'title="Navigation/Tabs"': 'title="Molecules/Tabs"',
  'title="Navigation/Sidebar"': 'title="Organisms/Sidebar"',
  'title="Navigation/DropdownMenu"': 'title="Organisms/DropdownMenu"',
  'title="Navigation/DataTable"': 'title="Organisms/DataTable"',
  'title="Layout/Modal"': 'title="Organisms/Modal"',
  'title="Layout/Drawer"': 'title="Organisms/Drawer"',
  'title="Layout/Card"': 'title="Organisms/Card"',
  'title="Layout/PageHeader"': 'title="Organisms/PageHeader"',
  'title="Data Display/Kanban"': 'title="Organisms/Kanban"',
  'title="Data Display/StatCard"': 'title="Organisms/StatCard"',
  'title="Data Display/EmptyState"': 'title="Organisms/EmptyState"',
  'title="Layout/EmptyStates"': 'title="Organisms/EmptyStates"',
};

function walkSync(dir, callback) {
  const files = fs.readdirSync(dir);
  files.forEach((file) => {
    var filepath = path.join(dir, file);
    const stats = fs.statSync(filepath);
    if (stats.isDirectory()) {
      walkSync(filepath, callback);
    } else if (stats.isFile()) {
      callback(filepath);
    }
  });
}

walkSync('src', (filepath) => {
  if (filepath.endsWith('.vue') || filepath.endsWith('.ts')) {
    let content = fs.readFileSync(filepath, 'utf8');
    let original = content;
    
    // Replace imports
    for (const [oldPath, newPath] of Object.entries(mappings)) {
      content = content.split(oldPath).join(newPath);
    }
    
    // Replace Story titles
    if (filepath.endsWith('.story.vue')) {
      for (const [oldTitle, newTitle] of Object.entries(preciseStoryMappings)) {
        content = content.split(oldTitle).join(newTitle);
      }
    }
    
    if (content !== original) {
      fs.writeFileSync(filepath, content);
      console.log('Updated:', filepath);
    }
  }
});
