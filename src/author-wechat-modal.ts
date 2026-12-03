import { App, Modal, Notice } from 'obsidian';
import authorWechatQr from '../assets/author-wechat.jpg';

/** 激活码下方：展示作者微信二维码，供用户扫码添加。 */
export class AuthorWechatModal extends Modal {
	onOpen(): void {
		const { contentEl, titleEl } = this;
		contentEl.empty();
		contentEl.addClass('vb-wechat-modal');
		titleEl.setText('添加微信');

		if (!authorWechatQr) {
			contentEl.createEl('p', { cls: 'vb-wechat-tip', text: '微信二维码图片缺失，请重新安装插件。' });
			return;
		}

		const img = contentEl.createEl('img', { cls: 'vb-wechat-qr' });
		img.alt = '作者微信二维码';
		img.src = authorWechatQr;
		img.addEventListener('error', () => {
			img.hide();
			if (!contentEl.querySelector('.vb-wechat-missing')) {
				contentEl.createEl('p', {
					cls: 'vb-wechat-tip vb-wechat-missing',
					text: '微信二维码加载失败。',
				});
			}
			new Notice('微信二维码加载失败');
		});

		contentEl.createEl('p', {
			cls: 'vb-wechat-tip',
			text: '用微信扫一扫添加作者。如需激活码，请注明来意。',
		});
	}

	onClose(): void {
		this.contentEl.empty();
	}
}

export function openAuthorWechat(app: App): void {
	if (!app) {
		return;
	}
	new AuthorWechatModal(app).open();
}
