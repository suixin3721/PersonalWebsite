/**
 * 站点级配置。
 * 联系方式目前只放邮箱；以后新增平台链接，直接往 contact.links 里加即可，
 * 页面会自动渲染，不需要改组件。
 */

export const site = {
  name: 'TBD',
  title: 'TBD · 个人网站',
  description: 'TBD',
} as const;

export const contact = {
  email: 'TBD',
  links: [] as Array<{ label: string; href: string }>,
} as const;

export const nav = [
  { label: '项目', href: '/#projects' },
  { label: '经历', href: '/#experience' },
  { label: '技能', href: '/#skills' },
  { label: '思考', href: '/thoughts/' },
  { label: '联系', href: '/#contact' },
] as const;
