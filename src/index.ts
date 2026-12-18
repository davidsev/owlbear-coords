import OBR from '@owlbear-rodeo/sdk';
import Mode from './Mode';

OBR.onReady(() => {
    OBR.tool.create({
        id: 'uk.co.davidsev.coords',
        shortcut: 'C',
        icons: [
            {
                icon: `${URL_PREFIX}/icon.svg`,
                label: 'Coords',
            },
        ],
        defaultMode: 'uk.co.davidsev.coords/mode',
    });

    OBR.tool.createMode(new Mode());
});
