let e;const t=async e=>{let{loadPyodide:t}=await import(
/* @vite-ignore */
`${e}pyodide.mjs`),n=await t({indexURL:e});return n.runPython(`
import sys, re, json, builtins, traceback
_LIMIT = 20000
class _TooMuchOutput(Exception): pass
class _Out:
    encoding = 'utf-8'
    def __init__(self, send): self.send, self.text = send, ''
    def write(self, s):
        self.text += s
        self.send(s)
        if len(self.text) > _LIMIT: raise _TooMuchOutput('')
        return len(s)
    def flush(self): pass
    def isatty(self): return False
class _TraceEnd(BaseException): pass
_STEPS = 400
def _show(v):
    try: s = repr(v)
    except Exception: s = '?'
    return s if len(s) <= 90 else s[:87] + '...'
def _tracer(steps, out, src):
    rows = src.split('\\n')
    was = [None, 0]
    # what the reader made: no modules, functions, classes or names Python adds
    hide = (type(sys), type(_show), type)
    def look(frame, line):
        frames, f = [], frame
        while f is not None:
            if f.f_code.co_filename == 'program.py' and (f.f_code.co_name == '<module>' or f.f_code.co_name[0] != '<'):
                frames.append({'name': f.f_code.co_name, 'vars': [[k, _show(v)] for k, v in list(f.f_locals.items()) if not k.startswith('__') and not isinstance(v, hide)]})
            f = f.f_back
        steps.append({'line': line, 'out': len(out.text), 'frames': frames[::-1]})
    def trace(frame, event, arg):
        if frame.f_code.co_filename != 'program.py' or (frame.f_code.co_name[0] == '<' and frame.f_code.co_name != '<module>'): return None
        if event == 'line':
            # a list written in one line, [f(x) for x in y], is one step and not one per item
            again, was[:] = was == [frame, frame.f_lineno], [frame, frame.f_lineno]
            if again and re.search(r'[\\[({].*\\bfor\\b', rows[frame.f_lineno - 1]): return trace
            if len(steps) >= _STEPS: raise _TraceEnd()
            look(frame, frame.f_lineno)
        elif event == 'return' and frame.f_code.co_name == '<module>': look(frame, 0)
        return trace
    return trace
def _run(src, check, typed, send, steps=None):
    out = _Out(send)
    seen, cut = [], False
    lines = typed.split('\\n') if typed else []
    def ask(prompt=''):
        if not lines: raise EOFError('')
        s = lines.pop(0)
        out.write(str(prompt) + s + '\\n')
        return s
    old, sys.stdout, sys.stderr = (sys.stdout, sys.stderr, builtins.input), out, out
    builtins.input = ask
    names = {'__name__': '__main__'}
    stage = 'error'
    try:
        code = compile(src, 'program.py', 'exec')
        try:
            if steps: sys.settrace(_tracer(seen, out, src))
            exec(code, names)
        except SystemExit: pass
        except _TraceEnd: cut = True
        finally: sys.settrace(None)
        if steps:
            if cut and seen: seen.append({**seen[-1], 'line': 0, 'out': len(out.text)})
            return json.dumps({'ok': True, 'trace': {'steps': seen, 'out': out.text, 'cut': cut}})
        if check:
            stage = 'check'
            names['OUT'] = out.text
            exec(compile(check, 'check.py', 'exec'), names)
        return json.dumps({'ok': True})
    except BaseException as e:
        line = getattr(e, 'lineno', None) if isinstance(e, SyntaxError) else next((f.lineno for f in reversed(traceback.extract_tb(e.__traceback__)) if f.filename == 'program.py'), None)
        kind = 'check' if stage == 'check' and isinstance(e, AssertionError) else 'error'
        return json.dumps({'ok': False, 'kind': kind, 'name': type(e).__name__.lstrip('_'), 'message': str(getattr(e, 'msg', None) or e), 'line': line})
    finally:
        sys.stdout, sys.stderr, builtins.input = old
`),n};self.onmessage=async n=>{try{let r=await(e??=t(n.data.home));if(self.postMessage({ready:!0}),!n.data.run)return;let{src:i,check:a,typed:o,steps:s}=n.data.run,c=``,l=()=>{c&&self.postMessage({out:c}),c=``},u=r.globals.get(`_run`)(i,a,o,e=>{(c+=e).length>400&&l()},s);l(),self.postMessage({done:JSON.parse(u)})}catch(e){self.postMessage({done:{ok:!1,kind:`start`,message:String(e)}})}};