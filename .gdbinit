
# Setup GDB to interpret in Python
python
import os,subprocess,sys
# Execute a Python using the user's shell and pull out the sys.path (for site-packages)
paths = subprocess.check_output('python3 -c "import os,sys;print(os.linesep.join(sys.path).strip())"',shell=True).decode("utf-8").split()
# Extend GDB's Python's search path
sys.path.extend(paths)
home_directory = os.path.expanduser("~")
sys.path.append(os.path.join(home_directory, 'PyCortexMDebug'))  # Important to add the correct path!

# load svd tools
from cmdebug.svd_gdb import LoadSVD
from cmdebug.dwt_gdb import DWT
DWT()
LoadSVD()
end 

svd_load STM32F446.svd
file build/bin/bzr_datalogger_f446re.elf
target remote :3333
monitor reset halt
load
monitor reset halt
b main
layout src
continue