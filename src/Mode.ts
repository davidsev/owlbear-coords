import OBR, {
    buildLabel,
    type Label,
    type ToolContext,
    type ToolEvent,
    type ToolIcon,
    type ToolMode,
} from '@owlbear-rodeo/sdk';

export default class Mode implements ToolMode {

    readonly id: string = 'uk.co.davidsev.coords/mode';
    readonly icons: ToolIcon[] = [{
        icon: `${URL_PREFIX}/icon.svg`,
        label: 'Coords',
        filter: {
            activeTools: ['uk.co.davidsev.coords'],
        },
    }];
    private label: Promise<Label> | null = null;

    private getLabel (): Promise<Label> {
        if (!this.label) {
            const label = buildLabel()
                .strokeColor('#FFFFFF')
                .locked(true)
                .disableHit(true)
                .layer('POPOVER')
                .build();
            this.label = OBR.scene.local.addItems([label]).then(() => label);
        }

        return this.label;
    }

    async onToolMove (_context: ToolContext, event: ToolEvent) {

        await OBR.scene.local.updateItems([await this.getLabel()], items => {
            const label = items[0];
            if (label) {
                const x = event.pointerPosition.x;
                const y = event.pointerPosition.y;
                label.text.plainText = `${x.toFixed(0)}, ${y.toFixed(0)}`;
                label.position = { x, y };
            }
        }, true);
    }

    async onDeactivate () {
        if (this.label) {
            const label = this.label;
            this.label = null; // Clear before the await so there's no overlap between removing the old and adding a new.
            await OBR.scene.local.deleteItems([(await label).id]);
        }
    }
}
