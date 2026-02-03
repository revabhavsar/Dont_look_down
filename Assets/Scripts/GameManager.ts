import { CharacterController } from "Character Controller.lsc/Character Controller/Character Controller";
import { CameraController } from "Camera Controller.lsc/CameraController/Camera Controller";
import { LeaderboardInfo } from "LeaderboardInfo.lsc/CC Resources/LeaderboardInfo";

enum GameState {
    StartMenu,
    Playing,
    End
}

@component
export class GameManager extends BaseScriptComponent {
    @input
    character: CharacterController;

    @input
    cameraController: CameraController;

    @input
    spawnPoint: SceneObject;

    @input
    startScreen: SceneObject;

    @input
    gameScreen: SceneObject;

    @input
    endScreen: SceneObject;

    @input
    timerText: Text;

    @input
    leaderboard: LeaderboardInfo;


    private state: GameState;
    private updateEvent: UpdateEvent;
    private time: number;

    onAwake() {
        this.updateEvent = this.createEvent("UpdateEvent");
        this.updateEvent.enabled = false;
        this.updateEvent.bind(() => this.onUpdate());
        this.setState(GameState.StartMenu);
  
    }

    public startGame() {
        if (this.state === GameState.Playing) {
            return;
        }
        this.setState(GameState.Playing);
        this.time = 0;
        this.respawnPlayer();
    }

    public restartGame() {
        this.endGame(false);
        this.startGame();
    }

    public endGame(submitScore: boolean = true) {
        if (this.state !== GameState.Playing) {
            return;
        }
        this.setState(GameState.End);
        this.character.stopMovement();
        if (submitScore) {
            this.leaderboard.submitScore(Math.floor(this.time));
        }
    }

    public respawnPlayer() {
        this.character.stopMovement();
        const spawn = this.spawnPoint.getTransform();
        const position = spawn.getWorldPosition();
        const rotation = spawn.getWorldRotation();
        this.character.setPosition(position);
        this.character.setRotation(rotation);
        this.cameraController.moveToTarget();
    }

    public getTime(): number {
        return this.time;
    }

    private onUpdate() {
        if (this.state !== GameState.Playing) {
            return;
        }
        this.time += this.updateEvent.getDeltaTime();
        this.timerText.text = `${this.formatTime(this.time)}`;
    }

    private setState(state: GameState) {
        this.state = state;
        this.startScreen.enabled = (state === GameState.StartMenu);
        this.gameScreen.enabled = (state === GameState.Playing);
        this.endScreen.enabled = (state === GameState.End);
        this.updateEvent.enabled = (state === GameState.Playing);
        this.character.enabled = (state === GameState.Playing);
    }

    private formatTime(time: number): string {
        const minutes = Math.floor(time / 60);
        const seconds = Math.floor(time % 60).toString();
        return `${minutes.toString().padStart(2, '0')}:${seconds.padStart(2, '0')}`;
    }
}
