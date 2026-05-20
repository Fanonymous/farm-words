import { _decorator, Component, Node } from 'cc';
import { SplashUI } from './SplashUI';
import { FarmScene } from './FarmScene';
import { QuizOverlay } from './QuizOverlay';
import { CompleteOverlay } from './CompleteOverlay';
import { AudioManager } from './AudioManager';
const { ccclass, property } = _decorator;

export enum GameState {
    Splash,
    Farm,
    Quiz,
    Complete,
}

export interface WordItem {
    id: string;
    word: string;
    imagePath: string;
    audioPath: string;
}

@ccclass('GameManager')
export class GameManager extends Component {
    @property(Node) splashLayer: Node = null!;
    @property(Node) farmLayer: Node = null!;
    @property(Node) quizLayer: Node = null!;
    @property(Node) completeLayer: Node = null!;

    @property(SplashUI) splashUI: SplashUI = null!;
    @property(FarmScene) farmScene: FarmScene = null!;
    @property(QuizOverlay) quizOverlay: QuizOverlay = null!;
    @property(CompleteOverlay) completeOverlay: CompleteOverlay = null!;

    private _state: GameState = GameState.Splash;
    private _completedWords: Set<string> = new Set();
    private _currentWord: WordItem | null = null;

    static readonly WORDS: WordItem[] = [
        { id: 'cow', word: 'cow', imagePath: 'images/cow', audioPath: 'audio/word-cow' },
        { id: 'pig', word: 'pig', imagePath: 'images/pig', audioPath: 'audio/word-pig' },
        { id: 'chicken', word: 'chicken', imagePath: 'images/chicken', audioPath: 'audio/word-chicken' },
        { id: 'horse', word: 'horse', imagePath: 'images/horse', audioPath: 'audio/word-horse' },
        { id: 'barn', word: 'barn', imagePath: 'images/barn', audioPath: 'audio/word-barn' },
        { id: 'tractor', word: 'tractor', imagePath: 'images/tractor', audioPath: 'audio/word-tractor' },
    ];

    get state(): GameState { return this._state; }
    get completedCount(): number { return this._completedWords.size; }
    get currentWord(): WordItem | null { return this._currentWord; }

    start() {
        this.splashUI.setOnPlay(() => this.onPlayClicked());
        this.farmScene.init(this);
        this.quizOverlay.init(this);
        this.completeOverlay.setOnPlayAgain(() => this.onPlayAgain());
        AudioManager.instance?.playBGM();
        this.switchState(GameState.Splash);
    }

    switchState(newState: GameState) {
        this._state = newState;
        this.splashLayer.active = newState === GameState.Splash;
        this.farmLayer.active = newState === GameState.Farm;
        this.quizLayer.active = newState === GameState.Quiz;
        this.completeLayer.active = newState === GameState.Complete;
    }

    onPlayClicked() {
        this.switchState(GameState.Farm);
    }

    onItemClicked(item: WordItem) {
        this._currentWord = item;
        this.switchState(GameState.Quiz);
    }

    onQuizCorrect() {
        if (this._currentWord) {
            this._completedWords.add(this._currentWord.id);
        }
        if (this._completedWords.size >= GameManager.WORDS.length) {
            this.switchState(GameState.Complete);
        } else {
            this.switchState(GameState.Farm);
        }
    }

    onPlayAgain() {
        this._completedWords.clear();
        this._currentWord = null;
        this.farmScene.reset();
        this.switchState(GameState.Splash);
    }

    isWordCompleted(id: string): boolean {
        return this._completedWords.has(id);
    }

    getDistractors(excludeId: string, count: number): WordItem[] {
        const pool = GameManager.WORDS.filter(w => w.id !== excludeId);
        const shuffled = pool.sort(() => Math.random() - 0.5);
        return shuffled.slice(0, count);
    }
}
