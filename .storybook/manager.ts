import { addons } from '@storybook/manager-api';
import { themes } from '@storybook/theming';

addons.setConfig({
    panelPosition: 'right',
    theme: {
        ...themes.normal,
        brandTitle: `
            <span style="display: inline-flex; align-items: center; gap: 8px">
                <span style="font-size: 20px; font-weight: 700">inca-ui</span>
                <span style="padding: 2px 8px; border-radius: 4px; background: #228be6; color: #fff; font-size: 12px; font-weight: 700; letter-spacing: 0.5px">v9 · MAIN</span>
            </span>
        `
    }
});
