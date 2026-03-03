import logger from "../../shared/logger.js";
import { getAnswerOnPhoto } from "./data.js";
import { config } from "../../app/config.js";
import { InlineKeyboard } from "grammy";

const pay = new InlineKeyboard().text("💵 Оплатить", "button-2");

export const getPhotoUrl = async (ctx) => {
  try {
    if (ctx.user.role != "userVip") return;
    if (ctx.user.tokenBalance <= 200)
      return ctx.reply(
        `Уважаемый пользователь, 
    твоя подписка к сожалению закночилась`,
        {
          reply_markup: pay,
        },
      );
    if (ctx.session.statusUi !== "chat")
      return ctx.reply('Пожалуйста нажмите на кнопку "Решить задание"');
    if (ctx.update.message.text) {
      const message = ctx.update.message.text;
    }
    const id = ctx.from.id;
    if (ctx.message.photo) {
      const photo = ctx.message.photo.pop();
      const file = await ctx.api.getFile(photo.file_id);
      const photoUrl = `https://api.telegram.org/file/bot${config.botToken}/${file.file_path}`;
    }
    const result = await getAnswerOnPhoto(message, id, photoUrl);
    ctx.reply(result);
  } catch (error) {
    logger.error("Ошибка в getPhotoUrl");
    throw error;
  }
};
