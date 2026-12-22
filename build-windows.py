"""用原版便携包和第一版源码构建跨屏散步 Windows 试用版。详见 BUILD.md。"""
# SPDX-License-Identifier: AGPL-3.0-or-later
import argparse
import hashlib
import os
from pathlib import Path
import subprocess
import tempfile
from zipfile import ZIP_DEFLATED, ZipFile

HERE = Path(__file__).resolve().parent
STOCK = '393c15365857de98e1c845f284059d200dc6e0d81c36605fe4e9dea9d1b61f03'
SOURCE = 'c79613aa861fc3f82d60beebce8ce832c37b5535ff31d85a6269e4aee3c4c952'
FIRST = '5052e75b82a14c8a3172658e1da17e6e074880878a26c9c7c345d48424c414cc'
PREFIX = 'resources/app/node_modules/cortico-world-desktop-pet/'
FILES = ('host/electron-main.cjs', 'host/preload.cjs', 'web/kit/body.js',
         'web/pet-app.js', 'web/pet.css', 'web/body-host.js', 'web/figure-frame.js')
NOTES = """跨屏散步 · 多肉奈创作 · Windows 试用版 02
请解压到新文件夹，启动 Coopanion.exe。不要覆盖日常使用的桌宠或复制个人数据。
右键桌宠，点「跨屏散步」，选好屏幕再点「跑过去」。自主散步时可直接改道，起跳或执行其他移动任务时请稍后再试。
这份非官方试用版沿用 Coopanion 0.2.28 的形象和原生动作。原作和素材归各自作者。
感谢墨韵瞳（Moyuntong）完成 Mac 适配和双屏实测，并发现了动作忙时缺少提示的问题。
龙听潮协助开发与测试，鲸冒泡参与体验。项目和构建说明见 https://github.com/DUOROUNAI/screenhop-for-coopanion
原版源码 https://github.com/Pal-AI-Lab/Coopanion/tree/8d3b478fcd37d735608e2a9b12a36ce1762636e2
在原版源码根目录依次应用 review/v0.2.28.patch、review/menu-feedback.patch 和 review/runup.patch 可还原改动。
代码按 AGPL-3.0-or-later 提供，许可和附加说明见 review/LICENSE-Coopanion.txt。其他组件沿用原许可。
"""


def verify(stream, expected):
    digest = hashlib.sha256()
    for block in iter(lambda: stream.read(1024 * 1024), b''):
        digest.update(block)
    if digest.hexdigest() != expected:
        raise ValueError(f'文件与指定版本不符，请检查原始压缩包。期望值为 {expected}')
    stream.seek(0)


def build(stock, source, output):
    patch = source.read('ScreenHop-mac-source/v0.2.28.patch')
    if hashlib.sha256(patch).hexdigest() != FIRST:
        raise ValueError('第一版补丁与公布的校验码不符')
    fixes = (HERE / 'menu-feedback.patch').read_bytes().replace(b'\r\n', b'\n')
    runup = (HERE / 'runup.patch').read_bytes().replace(b'\r\n', b'\n')
    extra = {'review/runup.patch': runup, '使用说明.txt': NOTES.encode('utf-8-sig'),
             'review/v0.2.28.patch': patch, 'review/menu-feedback.patch': fixes,
             'review/LICENSE-Coopanion.txt': source.read('ScreenHop-mac-source/LICENSE'),
             'review/build-windows.py': Path(__file__).read_bytes()}
    with tempfile.TemporaryDirectory() as work:
        for name in FILES:
            file = Path(work) / name
            file.parent.mkdir(exist_ok=True, parents=True)
            file.write_bytes(stock.read(PREFIX + name))
        for change in (patch, fixes, runup):
            subprocess.run(['git', '-c', 'core.autocrlf=false', 'apply', '-p3',
                            '--whitespace=error', '-'], cwd=work, input=change, check=True,
                           env={**os.environ, 'GIT_CEILING_DIRECTORIES': str(Path(work).parent)})
        changed = {PREFIX + name: (Path(work) / name).read_bytes() for name in FILES}
    with output.open('xb') as f:
        try:
            with ZipFile(f, 'w', compression=ZIP_DEFLATED, compresslevel=4) as z:
                for name, data in extra.items():
                    z.writestr(name, data)
                for info in stock.infolist():
                    name = info.filename
                    data = changed[name] if name in changed else stock.read(info)
                    z.writestr(info, data, compresslevel=4)
        except Exception:
            f.close()
            output.unlink()
            raise


if __name__ == '__main__':
    args = argparse.ArgumentParser(description=__doc__)
    args.add_argument('official', type=Path)
    args.add_argument('source', type=Path)
    args.add_argument('--output', type=Path, default=Path('ScreenHop-Windows-x64-preview-02.zip'))
    opts = args.parse_args()
    with opts.official.open('rb') as a, opts.source.open('rb') as b:
        verify(a, STOCK)
        verify(b, SOURCE)
        with ZipFile(a) as stock, ZipFile(b) as source:
            build(stock, source, opts.output)
    print(opts.output.resolve())

