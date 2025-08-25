const categories = document.querySelectorAll('#categories .item');


console.log(`У списку ${categories.length} категорії(й).`);


categories.forEach(category => {

  const title = category.querySelector('h2').textContent;

  const itemsCount = category.querySelectorAll('ul li').length;

  console.log(`Категорія: ${title}`);
  console.log(`Кількість елементів: ${itemsCount}`);
});
