'use strict'

const { escapeHTML, url_for } = require('hexo-util')
const { sectionOf } = require('../lib/content-sections')
const esc = value => escapeHTML(String(value || ''))
const href = value => esc(url_for.call(hexo, value))

hexo.on('generateBefore', () => {
  const related = hexo.extend.helper.get('related_posts')
  if (related && !related.sectionAware) {
    const scopedRelated = function (post) {
      const scoped = Object.create(post)
      Object.defineProperty(scoped, 'tags', {
        value: (post.tags || []).map(tag => ({
          posts: tag.posts.filter(candidate => sectionOf(candidate) === sectionOf(post))
        }))
      })
      return related.call(this, scoped)
    }
    scopedRelated.sectionAware = true
    hexo.extend.helper.register('related_posts', scopedRelated)
  }
})

hexo.extend.tag.register('life_archive', () => {
  const posts = hexo.locals.get('posts').sort('-date').filter(post => sectionOf(post) === 'life').toArray()
  let year
  let html = `<div class="life-archive"><p class="life-archive-count">${posts.length} 篇生活与阅读记录</p>`
  for (const post of posts) {
    const currentYear = post.date.format('YYYY')
    if (year !== currentYear) {
      if (year) html += '</ol>'
      html += `<h2>${currentYear}</h2><ol>`
      year = currentYear
    }
    html += `<li><time datetime="${post.date.format('YYYY-MM-DD')}">${post.date.format('MM-DD')}</time>` +
      `<a href="${href(post.path)}">${esc(post.title)}</a></li>`
  }
  return html + (year ? '</ol>' : '') + '</div>'
})
