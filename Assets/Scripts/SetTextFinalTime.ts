import { GameManager } from "./GameManager";

@component
export class SetTextFinalTime extends BaseScriptComponent {
    @input
    gameManager: GameManager;

    onAwake() {
        this.createEvent("OnEnableEvent").bind(() => this.onEnable());
        this.onEnable();
    }

    private onEnable() {
        const textComponent = this.getSceneObject().getComponent("Text");
        textComponent.text = Math.floor(this.gameManager.getTime()) + "s";
    }
}
