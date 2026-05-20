import { _decorator, Component, Node, Label, Sprite, tween, Vec3, UIOpacity, resources, SpriteFrame } from 'cc';
import { GameManager, WordItem } from './GameManager';
import { AudioManager } from './AudioManager';
const { ccclass, property } = _decorator;

@ccclass('QuizOverlay')
export class QuizOverlay extends Component {
    @property(Label) promptLabel: Label = null!;
    @property(Node) speakerButton: Node = null!;
    @property([Node]) optionCards: Node[] = [];
    @property(Node) panelNode: Node = null!;

    private _gameManager: GameManager | null = null;
    private _currentWord: WordItem | null = null;
    private _options: WordItem[] = [];
    private _answered: boolean = false;

    init(gameManager: GameManager) {
        this._gameManager = gameManager;
    }

    onEnable() {
        this._answered = false;
        this._currentWord = this._gameManager?.currentWord || null;
        if (!this._currentWord) return;

        this.promptLabel.string = `Find the ${this._currentWord.word}!`;
        this.setupOptions();
        this.playEntrance();
        this.setupListeners();
    }

    private setupOptions() {
        if (!this._currentWord || !this._gameManager) return;
        const distractors = this._gameManager.getDistractors(this._currentWord.id, 2);
        this._options = [this._currentWord, ...distractors]
            .sort(() => Math.random() - 0.5);

        for (let i = 0; i < this.optionCards.length && i < this._options.length; i++) {
            const card = this.optionCards[i];
            const option = this._options[i];
            this.loadCardImage(card, option.imagePath);
            card.name = option.id;
        }
    }

    private loadCardImage(card: Node, imagePath: string) {
        resources.load(imagePath + '/spriteFrame', SpriteFrame, (err, sf) => {
            if (err || !sf) return;
            const sprite = card.getComponentInChildren(Sprite);
            if (sprite) sprite.spriteFrame = sf;
        });
    }

    private playEntrance() {
        this.panelNode.scale = new Vec3(0.8, 0.8, 1);
        const opacity = this.panelNode.getComponent(UIOpacity)
            || this.panelNode.addComponent(UIOpacity);
        opacity.opacity = 0;

        tween(this.panelNode)
            .to(0.4, { scale: new Vec3(1, 1, 1) }, { easing: 'backOut' })
            .start();
        tween(opacity)
            .to(0.3, { opacity: 255 })
            .start();
    }

    private setupListeners() {
        for (const card of this.optionCards) {
            card.on(Node.EventType.TOUCH_END, () => this.onCardClicked(card), this);
        }
        this.speakerButton.on(Node.EventType.TOUCH_END, this.onSpeakerClicked, this);
    }

    private onCardClicked(card: Node) {
        if (this._answered) return;
        const selectedId = card.name;

        if (selectedId === this._currentWord?.id) {
            this._answered = true;
            this.playCorrectFeedback(card);
        } else {
            this.playWrongFeedback(card);
        }
    }

    private playCorrectFeedback(card: Node) {
        AudioManager.instance?.playSFX('audio/sfx-correct');
        tween(card)
            .to(0.2, { scale: new Vec3(1.2, 1.2, 1) }, { easing: 'backOut' })
            .start();
        this.scheduleOnce(() => {
            this._gameManager?.onQuizCorrect();
        }, 1.5);
    }

    private playWrongFeedback(card: Node) {
        AudioManager.instance?.playSFX('audio/sfx-wrong');
        const origX = card.position.x;
        tween(card)
            .to(0.05, { position: new Vec3(origX + 5, card.position.y, 0) })
            .to(0.05, { position: new Vec3(origX - 5, card.position.y, 0) })
            .to(0.05, { position: new Vec3(origX + 5, card.position.y, 0) })
            .to(0.05, { position: new Vec3(origX - 5, card.position.y, 0) })
            .to(0.05, { position: new Vec3(origX, card.position.y, 0) })
            .start();
    }

    private onSpeakerClicked() {
        if (this._currentWord) {
            AudioManager.instance?.playWord(this._currentWord.word);
        }
    }

    onDisable() {
        for (const card of this.optionCards) {
            card.off(Node.EventType.TOUCH_END);
            card.scale = new Vec3(1, 1, 1);
        }
        this.speakerButton.off(Node.EventType.TOUCH_END);
    }
}
