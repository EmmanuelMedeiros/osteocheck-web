const https = require('https');
const fs = require('fs');

const urls = {
  home: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzI0NGRjOWJiMDg4NDQzZjlhZjViOTc1YmJjMWE3ZTE0EgsSBxDmhKeF6RMYAZIBJAoKcHJvamVjdF9pZBIWQhQxMDc3OTQyOTMyMzc3NzQ0NDAxNw&filename=&opi=89354086',
  registration: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzU3ZDVmMTljYjY2ZDRmMzY5OGY3MTE0NTZiYmZjZDJkEgsSBxDmhKeF6RMYAZIBJAoKcHJvamVjdF9pZBIWQhQxMDc3OTQyOTMyMzc3NzQ0NDAxNw&filename=&opi=89354086',
  edit_professional: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzZkYTBmZjM5Zjg4MzQ4YTNiYjE3YTY2MzVjNmVmNjQ3EgsSBxDmhKeF6RMYAZIBJAoKcHJvamVjdF9pZBIWQhQxMDc3OTQyOTMyMzc3NzQ0NDAxNw&filename=&opi=89354086',
  patient_questionnaires: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sX2IzNjVlNjYxMTMzNDQ4MzI4ZGJjZGUzNzg2MjUxZDc1EgsSBxDmhKeF6RMYAZIBJAoKcHJvamVjdF9pZBIWQhQxMDc3OTQyOTMyMzc3NzQ0NDAxNw&filename=&opi=89354086',
  login: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzMzZmQ4YjA5NDU2YTQ0ZjhhYjQwM2RjMDliMTYzOTVmEgsSBxDmhKeF6RMYAZIBJAoKcHJvamVjdF9pZBIWQhQxMDc3OTQyOTMyMzc3NzQ0NDAxNw&filename=&opi=89354086',
  professional_patients: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sX2U3MmFlYzBmNGFmNzQyNDA4N2JiNTg4MmM1NTgzZGE3EgsSBxDmhKeF6RMYAZIBJAoKcHJvamVjdF9pZBIWQhQxMDc3OTQyOTMyMzc3NzQ0NDAxNw&filename=&opi=89354086'
};

const tmpDir = 'd:/Projetos/osteocheck-web/my-app/tmp_stitch';
if (!fs.existsSync(tmpDir)) {
  fs.mkdirSync(tmpDir);
}

const reqs = Object.entries(urls).map(([name, url]) => {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode !== 200) {
        console.error("Failed to download " + name + ": " + res.statusCode);
        res.resume();
        return reject();
      }
      const file = fs.createWriteStream(tmpDir + "/" + name + ".html");
      res.pipe(file);
      file.on('finish', () => {
        file.close();
        console.log("Downloaded " + name + ".html");
        resolve();
      });
    }).on('error', (err) => {
      console.error("Error downloading " + name + ": " + err.message);
      reject(err);
    });
  });
});

Promise.all(reqs).then(() => console.log('All downloads finished!'));
