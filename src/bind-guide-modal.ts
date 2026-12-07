import { App, Modal } from 'obsidian';
import obsidianPairShot from '../assets/guide-obsidian-pair.png';
import miniprogramPairShot from '../assets/guide-miniprogram-pair.png';

interface GuideStep {
	text: string;
	image?: string;
	imageAlt?: string;
	imageClass?: string;
}

const BIND_STEPS: GuideStep[] = [
	{
		text: '在这台电脑或手机的 Obsidian 里点击「生成配对码」。电脑和手机各有一个 6 位码，互不影响。',
		image: obsidianPairShot,
		imageAlt: 'Obsidian 中生成配对码',
	},
	{
		text: '打开微信，搜索小程序：SyncBridge-同步助手。',
	},
	{
		text: '在小程序里把电脑端码、手机端码分别填进对应输入框。绑完一端后，还可以继续绑另一端。',
		image: miniprogramPairShot,
		imageAlt: '微信小程序输入配对码',
		imageClass: 'vb-guide-shot-phone',
	},
];

const USE_STEPS = [
	'绑定后，在小程序里保存要归档的文章链接。',
	'回到 Obsidian，点击左侧栏的链接图标，或运行命令「拉取待处理链接」。',
	'文章会写入设置里的归档目录。',
];

/** 配对码旁：图文说明怎么绑定、怎么使用。 */
export class BindGuideModal extends Modal {
	onOpen(): void {
		const { contentEl, titleEl, modalEl } = this;
		contentEl.empty();
		modalEl.addClass('vb-guide-modal-window');
		contentEl.addClass('vb-guide-modal');
		titleEl.setText('怎么绑定和使用');

		contentEl.createEl('p', {
			cls: 'vb-guide-lead',
			text: '先在 Obsidian 生成配对码，再到微信小程序「SyncBridge-同步助手」里输入完成绑定。',
		});

		this.renderSteps(contentEl, BIND_STEPS);

		contentEl.createEl('h3', { cls: 'vb-guide-subtitle', text: '绑定之后' });
		const useList = contentEl.createEl('ol', { cls: 'vb-guide-steps' });
		for (const text of USE_STEPS) {
			useList.createEl('li', { text });
		}
	}

	onClose(): void {
		this.contentEl.empty();
	}

	private renderSteps(parent: HTMLElement, steps: GuideStep[]): void {
		if (steps.length === 0) {
			return;
		}
		const list = parent.createEl('ol', { cls: 'vb-guide-steps' });
		for (const step of steps) {
			const item = list.createEl('li');
			item.createEl('p', { text: step.text });
			if (step.image) {
				this.appendImage(item, step.image, step.imageAlt || step.text, step.imageClass);
			}
		}
	}

	private appendImage(parent: HTMLElement, src: string, alt: string, extraClass?: string): void {
		if (!src) {
			parent.createEl('p', { cls: 'vb-guide-missing', text: '示意图缺失，请重新安装插件。' });
			return;
		}
		const img = parent.createEl('img', { cls: extraClass ? `vb-guide-shot ${extraClass}` : 'vb-guide-shot' });
		img.alt = alt;
		img.src = src;
		img.addEventListener('error', () => {
			img.hide();
			if (!parent.querySelector('.vb-guide-missing')) {
				parent.createEl('p', { cls: 'vb-guide-missing', text: '示意图加载失败。' });
			}
		});
	}
}

export function openBindGuide(app: App): void {
	if (!app) {
		return;
	}
	new BindGuideModal(app).open();
}
