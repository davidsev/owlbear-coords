import OBR, {
    buildLabel,
    type InteractionManager,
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
    private interaction: InteractionManager<Label> | undefined = undefined;

    private createLabel (x: number, y: number): Label {
        return buildLabel()
            .plainText(`${x}, ${y}`)
            .strokeColor('#FFFFFF')
            .position({ x, y })
            .locked(true)
            .disableHit(true)
            .layer('POPOVER')
            .build();
    }

    async onToolMove (_context: ToolContext, event: ToolEvent) {
        // Make the label if we need to.
        if (!this.interaction)
            this.interaction = await OBR.interaction.startItemInteraction(this.createLabel(event.pointerPosition.x, event.pointerPosition.y));

        // Update the label.
        const [update] = this.interaction;
        update((label: Label) => {
            label.text.plainText = `${event.pointerPosition.x.toFixed(0)}, ${event.pointerPosition.y.toFixed(0)}`;
            label.position = { x: event.pointerPosition.x, y: event.pointerPosition.y };
        });
    }

    onDeactivate () {
        if (this.interaction) {
            const [, stop] = this.interaction;
            stop();
            this.interaction = undefined;
        }
    }
}
