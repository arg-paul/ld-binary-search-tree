export function linearSearch(title: string, data: any) {
  for (let i = 0; i < data.length; i++) {
    if (data[i].title === title) {
      return data[i];
    }
  }
  return "Not found!";
}
